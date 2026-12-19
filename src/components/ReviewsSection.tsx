"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Heart, ChevronLeft, ChevronRight, ExternalLink, Play } from 'lucide-react';

interface InstagramVideoTestimonial {
  id: string;
  shareUrl: string;
  embedUrl: string;
  label: string;
}

const INSTAGRAM_VIDEOS: InstagramVideoTestimonial[] = [
  {
    id: 'GF-a2YMwC',
    shareUrl: 'https://www.instagram.com/share/GF-a2YMwC',
    embedUrl: 'https://www.instagram.com/reel/DgKgBhvTud9/embed/',
    label: 'Seeker Experience 01',
  },
  {
    id: 'GtDsudUQ6',
    shareUrl: 'https://www.instagram.com/share/GtDsudUQ6',
    embedUrl: 'https://www.instagram.com/reel/Ddfz2jLsAj_/embed/',
    label: 'Seeker Experience 02',
  },
  {
    id: 'JZwvIdcvg',
    shareUrl: 'https://www.instagram.com/share/JZwvIdcvg',
    embedUrl: 'https://www.instagram.com/reel/DcdM08SgBfi/embed/',
    label: 'Seeker Experience 03',
  },
  {
    id: 'HXx-B_mF8',
    shareUrl: 'https://www.instagram.com/share/HXx-B_mF8',
    embedUrl: 'https://www.instagram.com/reel/DbU-RTPDpT3/embed/',
    label: 'Seeker Experience 04',
  },
  {
    id: 'FdXc0P1si',
    shareUrl: 'https://www.instagram.com/share/FdXc0P1si',
    embedUrl: 'https://www.instagram.com/reel/Daxg01jT7Db/embed/',
    label: 'Seeker Experience 05',
  },
  {
    id: 'DtkQCnxxg',
    shareUrl: 'https://www.instagram.com/share/DtkQCnxxg',
    embedUrl: 'https://www.instagram.com/reel/DaVH16kM8uJ/embed/',
    label: 'Seeker Experience 06',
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

export const ReviewsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionActive, setSectionActive] = useState(false);
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0, 1, 2]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSectionActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const ensureSlidesLoaded = (baseIndex: number) => {
    const visibleWindow = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
    setLoadedIndices((prev) => {
      const next = new Set(prev);
      for (let offset = 0; offset <= visibleWindow; offset++) {
        const idx = Math.min(INSTAGRAM_VIDEOS.length - 1, baseIndex + offset);
        next.add(idx);
      }
      return next.size === prev.length ? prev : Array.from(next);
    });
  };

  const scrollToSlide = (targetIdx: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const bounded = Math.max(0, Math.min(INSTAGRAM_VIDEOS.length - 1, targetIdx));
    ensureSlidesLoaded(bounded);
    const cardEl = container.children[bounded] as HTMLElement | undefined;
    if (cardEl) {
      const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
      container.scrollTo({
        left: Math.min(cardEl.offsetLeft, maxScroll),
        behavior: 'smooth',
      });
      setActiveIndex(bounded);
    }
  };

  const handleSlide = (direction: 'prev' | 'next') => {
    const container = sliderRef.current;
    if (!container) return;

    const firstCard = container.children[0] as HTMLElement | undefined;
    const cardStep = firstCard ? firstCard.offsetWidth + 20 : 340;
    const maxScroll = container.scrollWidth - container.clientWidth;

    if (direction === 'prev') {
      if (container.scrollLeft <= 12) {
        ensureSlidesLoaded(Math.max(0, INSTAGRAM_VIDEOS.length - 3));
        container.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: -cardStep, behavior: 'smooth' });
      }
    } else {
      if (container.scrollLeft >= maxScroll - 12) {
        ensureSlidesLoaded(0);
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        ensureSlidesLoaded(activeIndex + 1);
        container.scrollBy({ left: cardStep, behavior: 'smooth' });
      }
    }
  };

  const handleScrollSync = () => {
    const container = sliderRef.current;
    if (!container) return;
    const firstCard = container.children[0] as HTMLElement | undefined;
    if (!firstCard || firstCard.offsetWidth === 0) return;

    const approxIndex = Math.round(container.scrollLeft / (firstCard.offsetWidth + 20));
    const bounded = Math.max(0, Math.min(INSTAGRAM_VIDEOS.length - 1, approxIndex));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
      ensureSlidesLoaded(bounded);
    }
  };

  return (
    <section ref={sectionRef} id="reviews" className="py-20 sm:py-24 bg-[#f4f8fc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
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

          {/* Horizontal Snap Slider */}
          <div
            ref={sliderRef}
            onScroll={handleScrollSync}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {INSTAGRAM_VIDEOS.map((video, idx) => {
              const shouldMountEmbed = sectionActive && loadedIndices.includes(idx);

              return (
                <article
                  key={video.id}
                  className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.5px)] shrink-0 snap-center sm:snap-start rounded-2xl sm:rounded-3xl bg-white border border-[#CCD6F7]/80 hover:border-[#22C55E]/60 transition-all duration-300 relative flex flex-col shadow-md hover:shadow-xl overflow-hidden"
                >
                  {/* Top Dual Accent Bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#1718DF] via-[#22C55E] to-[#1718DF]" />

                  {/* Embedded Instagram Video Frame (Viewport-Gated Lazy Load) */}
                  <div className="relative w-full h-[460px] sm:h-[490px] bg-[#f8fafd] overflow-hidden flex items-center justify-center">
                    {shouldMountEmbed ? (
                      <iframe
                        src={video.embedUrl}
                        title={video.label}
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSectionActive(true);
                          setLoadedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
                        }}
                        className="flex flex-col items-center justify-center gap-3 text-center p-6 group"
                      >
                        <span className="w-14 h-14 rounded-full bg-[#EEF0FF] border border-[#CCD6F7] text-[#1718DF] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#0E1338]">
                          Load {video.label}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Card Footer Bar */}
                  <div className="px-4 py-3 border-t border-[#edf2f7] bg-white flex items-center justify-between gap-2 font-sans">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#EEF0FF] border border-[#CCD6F7] text-[#1718DF] flex items-center justify-center shrink-0">
                        <InstagramGlyph className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-bold text-[#0E1338] truncate">
                        {video.label}
                      </span>
                    </div>

                    <a
                      href={video.shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f1f6fb] hover:bg-[#1718DF] text-[#1718DF] hover:text-white border border-[#CCD6F7] text-[11px] font-bold transition-colors shrink-0"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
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
              {INSTAGRAM_VIDEOS.map((video, idx) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View ${video.label}`}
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
