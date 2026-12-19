export interface ResolvedInstagramReel {
  id: string;
  shortcode: string;
  shareUrl: string;
  reelUrl: string;
  label: string;
  videoUrl: string | null;
  playUrl: string | null;
  thumbnailUrl: string | null;
  username: string;
  caption: string;
}

export const REEL_SOURCES = [
  {
    id: 'GF-a2YMwC',
    shortcode: 'DgKgBhvTud9',
    shareUrl: 'https://www.instagram.com/share/GF-a2YMwC',
    reelUrl: 'https://www.instagram.com/reel/DgKgBhvTud9/',
    label: 'Seeker Experience 01',
  },
  {
    id: 'GtDsudUQ6',
    shortcode: 'Ddfz2jLsAj_',
    shareUrl: 'https://www.instagram.com/share/GtDsudUQ6',
    reelUrl: 'https://www.instagram.com/reel/Ddfz2jLsAj_/',
    label: 'Seeker Experience 02',
  },
  {
    id: 'JZwvIdcvg',
    shortcode: 'DcdM08SgBfi',
    shareUrl: 'https://www.instagram.com/share/JZwvIdcvg',
    reelUrl: 'https://www.instagram.com/reel/DcdM08SgBfi/',
    label: 'Seeker Experience 03',
  },
  {
    id: 'HXx-B_mF8',
    shortcode: 'DbU-RTPDpT3',
    shareUrl: 'https://www.instagram.com/share/HXx-B_mF8',
    reelUrl: 'https://www.instagram.com/reel/DbU-RTPDpT3/',
    label: 'Seeker Experience 04',
  },
  {
    id: 'FdXc0P1si',
    shortcode: 'Daxg01jT7Db',
    shareUrl: 'https://www.instagram.com/share/FdXc0P1si',
    reelUrl: 'https://www.instagram.com/reel/Daxg01jT7Db/',
    label: 'Seeker Experience 05',
  },
  {
    id: 'DtkQCnxxg',
    shortcode: 'DaVH16kM8uJ',
    shareUrl: 'https://www.instagram.com/share/DtkQCnxxg',
    reelUrl: 'https://www.instagram.com/reel/DaVH16kM8uJ/',
    label: 'Seeker Experience 06',
  },
];

let cachedReels: ResolvedInstagramReel[] | null = null;
let cacheExpiresAt = 0;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#064;/g, '@')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function unescapeJsonEmbeddedUrl(raw: string): string {
  return raw
    .replace(/\\\\\//g, '/')
    .replace(/\\\//g, '/')
    .replace(/\\u0025/gi, '%')
    .replace(/\\u0026/gi, '&')
    .replace(/\\/g, '');
}

function decodeCaptionText(raw: string): string {
  try {
    const unescapedOuter = raw
      .replace(/\r?\n/g, ' ')
      .replace(/\\\\/g, '\\')
      .replace(/\\"/g, '"');
    return JSON.parse(`"${unescapedOuter.replace(/"/g, '\\"')}"`);
  } catch {
    return raw
      .replace(/\\n/g, ' ')
      .replace(/\\\\n/g, ' ')
      .replace(/\\u[\dA-Fa-f]{4}/g, '')
      .trim();
  }
}

async function fetchReelMetadata(
  source: (typeof REEL_SOURCES)[number]
): Promise<ResolvedInstagramReel> {
  const fallback: ResolvedInstagramReel = {
    ...source,
    videoUrl: null,
    playUrl: null,
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Real reflections and healing moments shared by seekers at Shvaas Kriya Healing.',
  };

  try {
    const res = await fetch(`https://www.instagram.com/reel/${source.shortcode}/embed/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Accept: 'text/html,application/xhtml+xml',
      },
      cache: 'no-store',
    });

    if (!res.ok) return fallback;
    const html = await res.text();

    const vidMatch = html.match(/video_url\\":\\"(https:[^"]+?)\\"/);
    const imgMatch = html.match(/<img class="EmbeddedMediaImage"[^>]*src="([^"]+)"/);
    const userMatch = html.match(/<span class="UsernameText">([^<]+)<\/span>/);
    const capMatch = html.match(
      /edge_media_to_caption\\":\{\\"edges\\":\[\{\\"node\\":\{\\"text\\":\\"([\s\S]*?)\\"\}\}\]\}/
    );

    const videoUrl = vidMatch ? unescapeJsonEmbeddedUrl(vidMatch[1]) : null;

    return {
      ...source,
      videoUrl,
      playUrl: videoUrl ? `/api/instagram-video?id=${encodeURIComponent(source.shortcode)}` : null,
      thumbnailUrl: imgMatch ? decodeHtmlEntities(imgMatch[1]) : null,
      username: userMatch ? decodeHtmlEntities(userMatch[1]) : 'shvaas_kriya',
      caption: capMatch ? decodeCaptionText(capMatch[1]).replace(/\s+/g, ' ').trim() : fallback.caption,
    };
  } catch {
    return fallback;
  }
}

export async function getResolvedInstagramReels(forceRefresh = false): Promise<ResolvedInstagramReel[]> {
  const now = Date.now();
  if (!forceRefresh && cachedReels && now < cacheExpiresAt) {
    return cachedReels;
  }

  const reels = await Promise.all(REEL_SOURCES.map(fetchReelMetadata));
  const hasAnyMedia = reels.some((r) => Boolean(r.videoUrl || r.thumbnailUrl));
  if (hasAnyMedia) {
    cachedReels = reels;
    cacheExpiresAt = now + CACHE_TTL_MS;
  }
  return reels;
}
