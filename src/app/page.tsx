"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '../components/Navbar';
import { WhatIsSoundHealing } from '../components/WhatIsSoundHealing';
import { OffersShowcase } from '../components/OffersShowcase';
import { TherapiesSection } from '../components/TherapiesSection';
import { FrequencyDiagnostic } from '../components/FrequencyDiagnostic';
import { TeacherTraining } from '../components/TeacherTraining';
import { GallerySection } from '../components/GallerySection';
import { ReviewsSection } from '../components/ReviewsSection';
import { FAQSection } from '../components/FAQSection';
import { BookingModal } from '../components/BookingModal';
import { SanctuaryTickerCarousel } from '../components/SanctuaryTickerCarousel';
import { Footer } from '../components/Footer';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import { playSingingBowlStrike } from '../utils/audioSynthesizer';

// Dynamically load WebGL Three.js Singing Bowl with SSR disabled to ensure zero build/hydration errors
const ThreeSingingBowl = dynamic(
  () => import('../components/ThreeSingingBowl').then((mod) => mod.ThreeSingingBowl),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] sm:h-[440px] md:h-[480px] rounded-3xl bg-[#f1f6fb] flex items-center justify-center border border-[#e2eaf2]">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full border-2 border-[#1718DF] border-t-transparent animate-spin mx-auto" />
          <p className="text-xs uppercase tracking-widest text-[#1718DF] font-bold">
            Awakening 3D Tibetan Singing Bowl...
          </p>
        </div>
      </div>
    ),
  }
);

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [activeBowlChakra, setActiveBowlChakra] = useState<string>('solar');

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceForBooking(serviceId);
    setIsBookingOpen(true);
  };

  const handleToggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const handleStrikeHeroSample = () => {
    playSingingBowlStrike({
      frequency: 528,
      duration: 6.0,
      volume: 0.75,
      intensity: 0.85,
    });
  };

  return (
    <div className="min-h-screen bg-[#f6f9fc] text-[#1e293b] flex flex-col selection:bg-[#1718DF]/20 selection:text-[#0E1338]">
      {/* Top Fixed Header with Signature Shvaas Blue #1718DF Branding */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content */}
      <main className="flex-1">
        {/* ===================== HERO SECTION (White, Royal Blue & Baby-Green Mist) ===================== */}
        <section className="relative pt-24 sm:pt-32 pb-8 sm:pb-12 overflow-hidden bg-gradient-to-b from-[#e8f1fb] via-[#f3f7fc] to-[#f8fafd]">
          {/* Subtle Ambient Celestial Blue & Baby-Green Mist Glows */}
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[950px] h-[550px] pointer-events-none rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(34, 197, 94, 0.12) 0%, rgba(23, 24, 223, 0.08) 40%, rgba(224, 239, 255, 0.25) 60%, transparent 75%)',
            }}
          />
          <div
            className="absolute top-10 right-10 w-96 h-96 pointer-events-none rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(34, 197, 94, 0.14) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-20 left-10 w-80 h-80 pointer-events-none rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(23, 24, 223, 0.08) 0%, transparent 70%)',
            }}
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            {/* Top Sacred Badge with Baby Green Pulse (Instant render, no SSR fade delay) */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/95 border border-[#86EFAC]/80 text-[#1718DF] text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.2em] mb-4 sm:mb-6 shadow-sm font-bold font-sans max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shrink-0" />
              <span className="truncate sm:overflow-visible">
                <span className="hidden sm:inline">Rishikesh, Pune &amp; Online Sanctuary • </span>Breathe. Release. Reconnect
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#1718DF] shrink-0" />
            </div>

            {/* Verified Headline lockup with balanced responsive sizing */}
            <h1 className="font-serif tracking-tight text-[#0E1338] max-w-4xl mx-auto mb-3 sm:mb-4">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] sm:leading-[1.14]">
                Welcome to Shvaas Kriya Healing
              </span>
              <span className="block text-base sm:text-2xl md:text-3xl font-serif italic font-normal text-[#1718DF] leading-snug mt-2 sm:mt-3">
                A Space to Reconnect Through Breath, Sound &amp; Stillness
              </span>
            </h1>

            {/* Sub-copy from Client Brief - High Contrast & Dark Legibility */}
            <p className="text-sm sm:text-base md:text-lg text-[#334155] font-sans font-normal max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
              Step away from the noise of everyday life and make room for yourself. Explore mindful sessions, soulful healing journeys in Rishikesh, Pune &amp; Online, and learning journeys rooted in breath, sound, and presence.
            </p>

            {/* Unified Hero CTAs with balanced mobile touch targets */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 mb-8 sm:mb-10 w-full max-w-sm sm:max-w-none mx-auto">
              <button
                onClick={() => {
                  const el = document.getElementById('offers');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  else handleOpenBooking();
                }}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full bg-[#1718DF] hover:bg-[#2e30f0] text-white font-bold text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] active:scale-95 transition-all shadow-lg shadow-[#1718DF]/20 flex items-center justify-center gap-2 font-sans"
              >
                <span>Explore Our Experiences</span>
                <ArrowRight className="w-4 h-4 text-[#ffd875]" />
              </button>

              <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-3.5 w-full sm:w-auto">
                <button
                  onClick={() => {
                    const el = document.getElementById('healing');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else handleOpenBooking();
                  }}
                  className="w-full sm:w-auto px-4 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-[#f1f6fb] text-[#0E1338] border border-[#CCD6F7] hover:border-[#1718DF] text-xs uppercase tracking-wider sm:tracking-[0.16em] font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 shadow-sm font-sans"
                >
                  <span>Find Healing</span>
                </button>

                <button
                  onClick={handleStrikeHeroSample}
                  className="w-full sm:w-auto px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white hover:bg-[#f8fafd] text-[#0E1338] hover:text-[#1718DF] border border-[#CCD6F7] hover:border-[#22C55E] text-xs uppercase tracking-wider sm:tracking-[0.14em] font-semibold transition-all flex items-center justify-center gap-1.5 sm:gap-2 shadow-sm group font-sans"
                  title="Play 528Hz Tibetan Singing Bowl Strike"
                >
                  <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#EEF0FF] border border-[#CCD6F7] flex items-center justify-center text-[#1718DF] group-hover:scale-110 transition-transform shrink-0">
                    <Play className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-current ml-0.5" />
                  </div>
                  <span>528Hz Bowl</span>
                </button>
              </div>
            </div>

            {/* Moving Carousel for Key Sanctuary Pillars with Blue & Baby-Green Shades */}
            <div className="w-full pt-1 sm:pt-2">
              <SanctuaryTickerCarousel />
            </div>
          </div>
        </section>

        {/* ===================== ETHOS: A MOMENT TO BREATHE (Client Exact Copy) ===================== */}
        <RevealOnScroll>
          <section className="py-14 sm:py-16 relative bg-gradient-to-b from-white via-[#f7fcf9] to-white border-y border-[#e2edf6] text-center overflow-hidden">
            <div
              className="absolute top-0 left-1/3 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(34, 197, 94, 0.14) 0%, transparent 70%)',
              }}
            />
            <div
              className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(23, 24, 223, 0.12) 0%, transparent 70%)',
              }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#86EFAC] text-[#16A34A] text-xs uppercase tracking-[0.2em] mb-3.5 font-bold shadow-sm font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                A Moment of Stillness
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-[#0E1338] tracking-tight mb-4 leading-tight">
                Sometimes, All You Need Is a Moment to Breathe.
              </h2>
              <p className="text-base sm:text-lg text-[#1E293B] font-sans font-normal leading-relaxed max-w-3xl mx-auto">
                In a world that constantly asks you to do more, Shvaas Kriya Healing invites you to slow down, release tension, and reconnect with what matters. Through breathwork, yoga, sound, and mindful experiences, we create space for stillness, reflection, and meaningful connection.
              </p>
            </div>
          </section>
        </RevealOnScroll>

        {/* ===================== WHAT IS SOUND HEALING? (Reference Section with Rotating Badge) ===================== */}
        <RevealOnScroll>
          <WhatIsSoundHealing onLearnMore={() => handleOpenBooking()} />
        </RevealOnScroll>

        {/* ===================== 3D SINGING BOWL SANCTUARY (Optimized Three.js WebGL Altar) ===================== */}
        <section id="sanctuary" className="py-12 sm:py-14 relative bg-gradient-to-b from-[#f8fafd] to-[#edf4fa] border-t border-[#e2eaf2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center max-w-2xl mx-auto mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF0FF] border border-[#CCD6F7] text-[#1718DF] text-xs uppercase tracking-widest mb-2.5 font-bold shadow-sm font-sans">
                  <Sparkles className="w-3.5 h-3.5" />
                  Interactive 3D Sound Altar
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-[#0E1338] tracking-tight mb-2">
                  Experience The Singing Bowl In Real-Time
                </h2>
                <p className="text-sm sm:text-base text-[#1E293B] font-sans font-normal leading-relaxed max-w-xl mx-auto">
                  Strike the 7-metal Tibetan vessel, adjust the Solfeggio frequency to match any chakra, and experience the acoustic resonance in real time.
                </p>
              </div>
            </RevealOnScroll>

            {/* 3D WebGL Canvas Component (Equipped with Viewport IntersectionObserver) */}
            <ThreeSingingBowl
              activeChakraId={activeBowlChakra}
              onChakraSelect={(id) => setActiveBowlChakra(id)}
            />
          </div>
        </section>

        {/* ===================== SHVAAS KRIYA EXPERIENCES (Interactive 5-Part Showcase) ===================== */}
        <RevealOnScroll>
          <OffersShowcase
            onSelectOffer={(id) => {
              if (id === 'teacher-training') {
                handleOpenBooking('teacher-training-certification');
              } else {
                handleOpenBooking('individual-sound-healing');
              }
            }}
          />
        </RevealOnScroll>

        {/* ===================== THERAPIES & MODALITIES ===================== */}
        <RevealOnScroll>
          <TherapiesSection
            onSelectTherapy={handleOpenBooking}
            currency={currency}
            onToggleCurrency={handleToggleCurrency}
          />
        </RevealOnScroll>

        {/* ===================== FREQUENCY DIAGNOSTIC ENGINE ===================== */}
        <RevealOnScroll>
          <FrequencyDiagnostic
            onBookRecommended={handleOpenBooking}
            onPreviewChakraInBowl={(chakraId) => {
              setActiveBowlChakra(chakraId);
              const el = document.getElementById('sanctuary');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </RevealOnScroll>

        {/* ===================== TEACHER TRAINING CERTIFICATION ===================== */}
        <RevealOnScroll>
          <TeacherTraining
            onEnroll={() => handleOpenBooking('teacher-training-certification')}
            currency={currency}
          />
        </RevealOnScroll>

        {/* ===================== GALLERY OF SANCTUARY LIFE (Plum Gradient) ===================== */}
        <RevealOnScroll>
          <GallerySection />
        </RevealOnScroll>

        {/* ===================== REVIEWS & GUEST VOICES ===================== */}
        <RevealOnScroll>
          <ReviewsSection />
        </RevealOnScroll>

        {/* ===================== FREQUENTLY ASKED QUESTIONS (Plum Accordion) ===================== */}
        <RevealOnScroll>
          <FAQSection />
        </RevealOnScroll>

        {/* ===================== HEALING IN RISHIKESH & PUNE ===================== */}
        <RevealOnScroll>
          <section id="healing" className="py-20 sm:py-24 relative bg-gradient-to-b from-[#f1f6fb] via-[#f7fcf8] to-white border-t border-[#e2eaf2] overflow-hidden scroll-mt-20">
            {/* Ambient Dual-Tone Blue & Baby Green Glows (zero CSS blur pass) */}
            <div
              className="absolute top-0 left-1/4 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(34, 197, 94, 0.14) 0%, transparent 70%)',
              }}
            />
            <div
              className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(23, 24, 223, 0.12) 0%, transparent 70%)',
              }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#86EFAC] text-[#16A34A] text-xs uppercase tracking-[0.2em] mb-4 font-bold shadow-sm font-sans">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                Healing in Rishikesh &amp; Pune
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#0E1338] mb-4 tracking-tight leading-tight">
                Come to Rishikesh &amp; Pune. Make Space for Yourself.
              </h2>
              <p className="text-base sm:text-lg text-[#1E293B] font-sans font-normal max-w-3xl mx-auto mb-8 leading-relaxed">
                Discover Rishikesh and Pune through thoughtfully curated healing journeys that bring together mindful mornings, sound healing, sattvic meals, herbal teas, local explorations, and the beauty of peaceful stillness. Each journey is shaped around the experience, with selected hospitality partners and spaces that complement the journey.
              </p>

              {/* Healing Highlights Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
                {['Mindful Mornings & Yoga', 'Sound & Aqua Sound Healing', 'Sattvic Meals & Herbal Teas', 'Peaceful Explorations', 'Curated Boutique Spaces'].map((item, idx) => (
                  <span
                    key={idx}
                    className="text-xs sm:text-sm font-semibold text-[#0E1338] bg-white border border-[#86EFAC]/70 px-3.5 py-1.5 rounded-full shadow-sm font-sans flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    {item}
                  </span>
                ))}
              </div>

              {/* Callout Box from Client Brief */}
              <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#CCD6F7] shadow-xl max-w-2xl mx-auto">
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-[#0E1338] mb-2">
                  Your Journey Back to Yourself Can Begin Here.
                </h3>
                <p className="text-sm sm:text-base text-[#1E293B] font-sans font-normal mb-6 leading-relaxed">
                  Find the session, healing journey, or learning path that feels right for you.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <button
                    onClick={() => handleOpenBooking()}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl bg-[#1718DF] hover:bg-[#6882FF] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition active:scale-95 font-sans"
                  >
                    Explore Experiences / Enquire Now
                  </button>
                  <a
                    href="https://wa.me/919735953595"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 sm:px-7 py-3.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md active:scale-95 font-sans"
                  >
                    <span>Chat on WhatsApp (+91 97359 53595)</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </main>

      {/* Global Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialServiceId={selectedServiceForBooking}
        currency={currency}
      />

      {/* Exact Reference Plum Footer */}
      <Footer />
    </div>
  );
}
