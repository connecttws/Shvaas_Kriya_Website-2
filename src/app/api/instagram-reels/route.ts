import { NextResponse } from 'next/server';
import { getResolvedInstagramReels } from '@/utils/instagramReels';

export async function GET() {
  const reels = await getResolvedInstagramReels();

  // Strip raw upstream CDN videoUrl from client payload; expose same-origin playUrl
  const clientReels = reels.map(({ videoUrl: _raw, ...rest }) => rest);

  return NextResponse.json(
    { reels: clientReels },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600',
      },
    }
  );
}
