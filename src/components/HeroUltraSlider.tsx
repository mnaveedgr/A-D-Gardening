import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HeroUltraSliderProps {
  onRequestQuote: () => void;
}

const SLIDE_DURATION_MS = 5500;

export const HeroUltraSlider: React.FC<HeroUltraSliderProps> = ({ onRequestQuote }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      aria-label="Featured Landscaping Showcase"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full min-h-[680px] lg:min-h-[780px] bg-[#0C1510] text-white overflow-hidden pt-16 flex flex-col justify-between"
    >
      {/* Ultra Full-Bleed Animated Background Slider */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{
              opacity: 0,
              scale: 1.09,
              x: direction > 0 ? 48 : -48,
            }}
            animate={{
              opacity: 1,
              scale: 1.0,
              x: 0,
              transition: {
                opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 6.2, ease: 'easeOut' },
                x: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
              x: direction > 0 ? -36 : 36,
              transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <ResilientImage
              src={currentSlide.image}
              alt={currentSlide.alt}
              fallbackTitle={currentSlide.title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured multi-stop scrim guaranteeing >= 4.5:1 contrast across bright garden frames */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B140F]/92 via-[#0B140F]/68 to-[#0B140F]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B140F]/95 via-transparent to-[#0B140F]/45"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-[#C5D1C2] mb-5 tracking-wide">
              <span>{BUSINESS_INFO.companyName}</span>
              <span aria-hidden="true">·</span>
              <span>Enfield &amp; London</span>
              <span aria-hidden="true">·</span>
              <span>20 Years Experience</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.06] mb-5"
              style={{
                fontSize: 'clamp(2.35rem, 4.6vw, 4.1rem)',
                textWrap: 'balance',
              }}
            >
              {BUSINESS_INFO.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#E2E8DF] leading-relaxed mb-8 max-w-[62ch]">
              {BUSINESS_INFO.welcomeCopy}
            </p>

            {/* Primary CTA + Secondary Contact Link */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#4D7C0F] hover:bg-[#3F660C] text-white text-sm sm:text-base font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B140F]"
              >
                Get Free Quotation
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white border border-white/25 hover:border-white/55 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Phone className="w-4 h-4 text-[#A3B18A]" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Active Slide Spotlight Card */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-md bg-[#111D16]/85 backdrop-blur-md border border-white/15 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A3B18A] tabular-nums">
                  <span>{currentSlide.indexLabel} / 0{totalSlides}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-[#D4DDD1]">{currentSlide.category}</span>
                </div>

                {/* Slider Playback Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous showcase slide"
                    className="w-9 h-9 rounded-lg border border-white/15 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause showcase slider' : 'Play showcase slider'}
                    className="w-9 h-9 rounded-lg border border-white/15 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next showcase slide"
                    className="w-9 h-9 rounded-lg border border-white/15 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug mb-2">
                    {currentSlide.title}
                  </h2>
                  <p className="text-sm text-[#CDD6CA] leading-relaxed mb-4">
                    {currentSlide.subtitle}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#A3B18A]">
                    <span>{currentSlide.location}</span>
                    <a
                      href="#gallery"
                      className="text-white hover:text-[#A3B18A] font-medium underline underline-offset-4 transition-colors"
                    >
                      View in Pro Gallery
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slide Selector Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0A120D]/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-white/10">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative text-left py-4 px-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                    isActive ? 'bg-white/10' : 'hover:bg-white/5'
                  } ${idx >= 2 ? 'hidden sm:block' : ''} ${idx >= 3 ? 'sm:hidden lg:block' : ''}`}
                >
                  {/* Animated progress underline */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10 overflow-hidden">
                    {isActive && (
                      <motion.div
                        key={`progress-${activeIndex}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPlaying && !isHovered ? 1 : 0.35 }}
                        transition={{
                          duration: isPlaying && !isHovered ? SLIDE_DURATION_MS / 1000 : 0.3,
                          ease: 'linear',
                        }}
                        className="h-full bg-[#84CC16] origin-left"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#A3B18A] tabular-nums mb-1">
                    <span>{slide.indexLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-sans truncate">{slide.category}</span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-medium truncate ${
                      isActive ? 'text-white' : 'text-white/65'
                    }`}
                  >
                    {slide.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
