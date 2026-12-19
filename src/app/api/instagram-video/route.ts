import { NextRequest, NextResponse } from 'next/server';
import { getResolvedInstagramReels, REEL_SOURCES } from '@/utils/instagramReels';

const ALLOWED_SHORTCODES = new Set(REEL_SOURCES.map((r) => r.shortcode));

interface CachedVideoEntry {
  buffer: Uint8Array;
  contentType: string;
  expiresAt: number;
}

const VIDEO_CACHE_TTL_MS = 15 * 60 * 1000;
const videoCache = new Map<string, CachedVideoEntry>();
const inFlightFetches = new Map<string, Promise<CachedVideoEntry | null>>();

async function loadVideoBuffer(shortcode: string): Promise<CachedVideoEntry | null> {
  const cached = videoCache.get(shortcode);
  if (cached && Date.now() < cached.expiresAt) {
    return cached;
  }

  const existingPromise = inFlightFetches.get(shortcode);
  if (existingPromise) {
    return existingPromise;
  }

  const fetchPromise = (async (): Promise<CachedVideoEntry | null> => {
    try {
      let reels = await getResolvedInstagramReels();
      let target = reels.find((r) => r.shortcode === shortcode);

      if (!target?.videoUrl) {
        reels = await getResolvedInstagramReels(true);
        target = reels.find((r) => r.shortcode === shortcode);
      }

      if (!target?.videoUrl) return null;

      let upstreamRes = await fetch(target.videoUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        cache: 'no-store',
      });

      if (upstreamRes.status === 403 || upstreamRes.status === 410) {
        reels = await getResolvedInstagramReels(true);
        target = reels.find((r) => r.shortcode === shortcode);
        if (!target?.videoUrl) return null;
        upstreamRes = await fetch(target.videoUrl, {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          cache: 'no-store',
        });
      }

      if (!upstreamRes.ok) return null;

      const arrayBuf = await upstreamRes.arrayBuffer();
      const entry: CachedVideoEntry = {
        buffer: new Uint8Array(arrayBuf),
        contentType: upstreamRes.headers.get('content-type') || 'video/mp4',
        expiresAt: Date.now() + VIDEO_CACHE_TTL_MS,
      };
      videoCache.set(shortcode, entry);
      return entry;
    } finally {
      inFlightFetches.delete(shortcode);
    }
  })();

  inFlightFetches.set(shortcode, fetchPromise);
  return fetchPromise;
}

export async function GET(req: NextRequest) {
  const shortcode = req.nextUrl.searchParams.get('id');
  if (!shortcode || !ALLOWED_SHORTCODES.has(shortcode)) {
    return NextResponse.json({ error: 'Invalid reel id' }, { status: 400 });
  }

  const entry = await loadVideoBuffer(shortcode);
  if (!entry) {
    return NextResponse.json({ error: 'Video unavailable' }, { status: 404 });
  }

  const total = entry.buffer.byteLength;
  const rangeHeader = req.headers.get('range');

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}` },
      });
    }

    let start = match[1] ? parseInt(match[1], 10) : 0;
    let end = match[2] ? parseInt(match[2], 10) : total - 1;

    if (!match[1] && match[2]) {
      // Suffix byte range: bytes=-500
      const suffixLen = parseInt(match[2], 10);
      start = Math.max(0, total - suffixLen);
      end = total - 1;
    }

    if (Number.isNaN(start) || Number.isNaN(end) || start >= total || start > end) {
      return new NextResponse(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}` },
      });
    }

    end = Math.min(end, total - 1);
    const chunk = entry.buffer.subarray(start, end + 1);

    return new NextResponse(Buffer.from(chunk), {
      status: 206,
      headers: {
        'Content-Type': entry.contentType,
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Content-Length': String(chunk.byteLength),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=900',
      },
    });
  }

  return new NextResponse(Buffer.from(entry.buffer), {
    status: 200,
    headers: {
      'Content-Type': entry.contentType,
      'Content-Length': String(total),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=900',
    },
  });
}
