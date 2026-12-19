"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface ReelCardData {
  id: string;
  shortcode: string;
  shareUrl: string;
  reelUrl: string;
  label: string;
  playUrl: string | null;
  thumbnailUrl: string | null;
  username: string;
  caption: string;
}

const INITIAL_REELS: ReelCardData[] = [
  {
    id: 'GF-a2YMwC',
    shortcode: 'DgKgBhvTud9',
    shareUrl: 'https://www.instagram.com/share/GF-a2YMwC',
    reelUrl: 'https://www.instagram.com/reel/DgKgBhvTud9/',
    label: 'Seeker Experience 01',
    playUrl: '/api/instagram-video?id=DgKgBhvTud9',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Real experiences, heartfelt words, and serene moments at Shvaas Kriya Healing.',
  },
  {
    id: 'GtDsudUQ6',
    shortcode: 'Ddfz2jLsAj_',
    shareUrl: 'https://www.instagram.com/share/GtDsudUQ6',
    reelUrl: 'https://www.instagram.com/reel/Ddfz2jLsAj_/',
    label: 'Seeker Experience 02',
    playUrl: '/api/instagram-video?id=Ddfz2jLsAj_',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Authentic reflections shared by seekers through breathwork and sound healing.',
  },
  {
    id: 'JZwvIdcvg',
    shortcode: 'DcdM08SgBfi',
    shareUrl: 'https://www.instagram.com/share/JZwvIdcvg',
    reelUrl: 'https://www.instagram.com/reel/DcdM08SgBfi/',
    label: 'Seeker Experience 03',
    playUrl: '/api/instagram-video?id=DcdM08SgBfi',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Deep calm, emotional release, and presence shared in our sanctuary.',
  },
  {
    id: 'HXx-B_mF8',
    shortcode: 'DbU-RTPDpT3',
    shareUrl: 'https://www.instagram.com/share/HXx-B_mF8',
    reelUrl: 'https://www.instagram.com/reel/DbU-RTPDpT3/',
    label: 'Seeker Experience 04',
    playUrl: '/api/instagram-video?id=DbU-RTPDpT3',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Transformative sound healing sessions experienced in Rishikesh, Pune & Online.',
  },
  {
    id: 'FdXc0P1si',
    shortcode: 'Daxg01jT7Db',
    shareUrl: 'https://www.instagram.com/share/FdXc0P1si',
    reelUrl: 'https://www.instagram.com/reel/Daxg01jT7Db/',
    label: 'Seeker Experience 05',
    playUrl: '/api/instagram-video?id=Daxg01jT7Db',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Voices of inner stillness and reconnection from our healing community.',
  },
  {
    id: 'DtkQCnxxg',
    shortcode: 'DaVH16kM8uJ',
    shareUrl: 'https://www.instagram.com/share/DtkQCnxxg',
    reelUrl: 'https://www.instagram.com/reel/DaVH16kM8uJ/',
    label: 'Seeker Experience 06',
    playUrl: '/api/instagram-video?id=DaVH16kM8uJ',
    thumbnailUrl: null,
    username: 'shvaas_kriya',
    caption: 'Mindful journeys through breath, sound bowls, and deep meditative rest.',
  },
];

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface ReelVideoCardProps {
  reel: ReelCardData;
  isPlaying: boolean;
  isMuted: boolean;
  onPlayStart: () => void;
  onStop: () => void;
  onToggleMute: () => void;
}

const ReelVideoCard: React.FC<ReelVideoCardProps> = ({
  reel,
  isPlaying,
  isMuted,
  onPlayStart,
  onStop,
  onToggleMute,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideoError, setHasVideoError] = useState(false);

  // Pause this card if another card starts playing or user slides away
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!isPlaying && !vid.paused) {
      vid.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayClick = () => {
    const vid = videoRef.current;
    if (!vid) return;

    onPlayStart();
    vid.muted = isMuted;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback to muted playback if browser blocks unmuted autoplay
        vid.muted = true;
        vid.play().catch(() => {});
      });
    }
  };

  const canPlayNativeVideo = Boolean(reel.playUrl) && !hasVideoError;

  return (
    <article className="w-full rounded-2xl sm:rounded-3xl bg-white border border-[#CCD6F7]/90 hover:border-[#22C55E]/70 transition-all duration-300 relative flex flex-col shadow-md hover:shadow-xl overflow-hidden">
      {/* Top Shvaas Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#1718DF] via-[#22C55E] to-[#1718DF] shrink-0" />

      {/* Compact Native Card Header */}
      <div className="px-3.5 py-2.5 bg-white border-b border-[#edf2f7] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/images/shvaas-logo.png"
            alt={reel.username}
            className="w-7 h-7 rounded-full object-cover border border-[#CCD6F7] bg-[#1718DF] shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0E1338] truncate font-sans">
              @{reel.username}
            </div>
            <div className="text-[10px] text-[#64748b] font-medium truncate font-sans">
              {reel.label}
            </div>
          </div>
        </div>

        <a
          href={reel.shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1718DF] hover:bg-[#2e30f0] text-white text-[11px] font-bold transition-colors shrink-0 shadow-sm"
        >
          <InstagramGlyph className="w-3 h-3" />
          <span>Instagram</span>
        </a>
      </div>

      {/* Compact Full-Width Video Stage (Original Desktop Size, Zero Tint on Thumbnail) */}
      <div className="relative w-full h-[420px] sm:h-[440px] bg-black overflow-hidden">
        {canPlayNativeVideo ? (
          <>
            <video
              ref={videoRef}
              src={reel.playUrl!}
              poster={reel.thumbnailUrl || undefined}
              playsInline
              controls={isPlaying}
              preload="none"
              onPlay={onPlayStart}
              onPause={() => {
                if (isPlaying) onStop();
              }}
              onEnded={onStop}
              onError={() => setHasVideoError(true)}
              className="w-full h-full object-contain bg-black"
            />

            {/* Unaltered Natural Thumbnail Play Overlay (Zero Color Change) */}
            {!isPlaying && (
              <button
                type="button"
                onClick={handlePlayClick}
                aria-label={`Play ${reel.label}`}
                className="absolute inset-0 z-10 flex items-center justify-center bg-transparent cursor-pointer group"
              >
                <span className="w-16 h-16 rounded-full bg-white/95 text-[#1718DF] border border-[#CCD6F7] shadow-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 active:scale-95">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
              </button>
            )}

            {/* Audio Toggle while Playing */}
            {isPlaying && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMute();
                }}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center transition"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center relative bg-black">
            {reel.thumbnailUrl && (
              <img
                src={reel.thumbnailUrl}
                alt={reel.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
              <button
                type="button"
                onClick={() => {
                  setHasVideoError(false);
                }}
                className="px-4 py-2 rounded-full bg-white text-[#1718DF] font-bold text-xs shadow-lg border border-[#CCD6F7] hover:scale-105 transition-transform"
              >
                Tap to Retry Video
              </button>
              <a
                href={reel.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white/90 bg-black/60 px-3.5 py-1.5 rounded-full border border-white/25 inline-flex items-center gap-1.5 hover:bg-black/80"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Compact Card Footer */}
      <div className="px-3.5 py-2.5 bg-white border-t border-[#edf2f7] flex items-center justify-between gap-2 font-sans shrink-0">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#16A34A] truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
          <span className="truncate">{reel.label}</span>
        </span>
        <a
          href={reel.shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1718DF] hover:underline shrink-0"
        >
          <span>Watch on IG</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
};

export const ReviewsSection: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [reels, setReels] = useState<ReelCardData[]>(INITIAL_REELS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/instagram-reels')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.reels && Array.isArray(data.reels)) {
          setReels((prev) =>
            data.reels.map((item: ReelCardData, idx: number) => ({
              ...prev[idx],
              ...item,
              playUrl: item.playUrl || prev[idx]?.playUrl || `/api/instagram-video?id=${item.shortcode}`,
            }))
          );
        }
      })
      .catch(() => {
        // Keep graceful fallback cards
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSlide = (targetIdx: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const bounded = Math.max(0, Math.min(reels.length - 1, targetIdx));
    const cardEl = container.children[bounded] as HTMLElement | undefined;
    if (cardEl) {
      const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
      container.scrollTo({
        left: Math.min(cardEl.offsetLeft, maxScroll),
        behavior: 'smooth',
      });
      setActiveIndex(bounded);
      setPlayingId(null);
    }
  };

  const handleSlide = (direction: 'prev' | 'next') => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    if (isMobile) {
      const nextIdx =
        direction === 'prev'
          ? (activeIndex <= 0 ? reels.length - 1 : activeIndex - 1)
          : (activeIndex >= reels.length - 1 ? 0 : activeIndex + 1);
      scrollToSlide(nextIdx);
      return;
    }

    const container = sliderRef.current;
    if (!container) return;
    const firstCard = container.children[0] as HTMLElement | undefined;
    const cardStep = firstCard ? firstCard.offsetWidth + 20 : 360;
    const maxScroll = container.scrollWidth - container.clientWidth;

    setPlayingId(null);
    if (direction === 'prev') {
      if (container.scrollLeft <= 12) {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: -cardStep, behavior: 'smooth' });
      }
    } else {
      if (container.scrollLeft >= maxScroll - 12) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: cardStep, behavior: 'smooth' });
      }
    }
  };

  const handleScrollSync = () => {
    const container = sliderRef.current;
    if (!container) return;
    const firstCard = container.children[0] as HTMLElement | undefined;
    if (!firstCard || firstCard.offsetWidth === 0) return;

    const gapPx = window.innerWidth < 640 ? 16 : 20;
    const approxIndex = Math.round(container.scrollLeft / (firstCard.offsetWidth + gapPx));
    const bounded = Math.max(0, Math.min(reels.length - 1, approxIndex));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
    }
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#f4f8fc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#86EFAC] text-[#16A34A] text-xs uppercase tracking-[0.2em] mb-4 font-bold shadow-sm font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <Heart className="w-3.5 h-3.5 text-[#16A34A]" />
            Seeker Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#0E1338] tracking-tight mb-4">
            Words from Realigned Souls
          </h2>
          <p className="text-base sm:text-lg text-[#1E293B] font-sans font-normal leading-relaxed max-w-2xl mx-auto">
            Watch real moments and video reflections shared by seekers across our Rishikesh, Pune &amp; Online sanctuaries.
          </p>
        </div>

        {/* Slide Arrow Carousel Wrapper */}
        <div className="relative">
          {/* Desktop Side Slide Arrows */}
          <button
            type="button"
            onClick={() => handleSlide('prev')}
            aria-label="Previous video testimonial"
            className="hidden md:flex absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-[#1718DF] text-[#0E1338] hover:text-white border border-[#CCD6F7] shadow-lg items-center justify-center transition-all active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => handleSlide('next')}
            aria-label="Next video testimonial"
            className="hidden md:flex absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-[#1718DF] text-[#0E1338] hover:text-white border border-[#CCD6F7] shadow-lg items-center justify-center transition-all active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Native Touch-Slideable Snap Slider on Mobile + 3-Card Grid Window on Desktop */}
          <div
            ref={sliderRef}
            onScroll={handleScrollSync}
            className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.5px)] shrink-0 snap-center sm:snap-start"
              >
                <ReelVideoCard
                  reel={reel}
                  isPlaying={playingId === reel.id}
                  isMuted={isMuted}
                  onPlayStart={() => setPlayingId(reel.id)}
                  onStop={() => setPlayingId((prev) => (prev === reel.id ? null : prev))}
                  onToggleMute={() => setIsMuted((prev) => !prev)}
                />
              </div>
            ))}
          </div>

          {/* Mobile & Desktop Bottom Slide Arrow Controls + Dots */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => handleSlide('prev')}
              aria-label="Previous video card"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#1718DF] text-[#0E1338] hover:text-white border border-[#CCD6F7] shadow-sm flex items-center justify-center transition-all active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {reels.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View ${reel.label}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? 'w-7 bg-[#1718DF]'
                      : 'w-2 bg-[#CCD6F7] hover:bg-[#22C55E]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleSlide('next')}
              aria-label="Next video card"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#1718DF] text-[#0E1338] hover:text-white border border-[#CCD6F7] shadow-sm flex items-center justify-center transition-all active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
