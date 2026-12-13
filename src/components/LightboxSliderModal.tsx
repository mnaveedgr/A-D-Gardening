import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { GalleryItem } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface LightboxSliderModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onEnquireProject: (item: GalleryItem) => void;
}

export const LightboxSliderModal: React.FC<LightboxSliderModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onEnquireProject,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Project Gallery: ${currentItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#0A110D]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
        >
          {/* Top Modal Header */}
          <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#C5D1C2]">
              <span className="font-mono tabular-nums text-[#84CC16]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentItem.category}</span>
              <span aria-hidden="true">·</span>
              <span>{currentItem.location}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Slider Stage */}
          <div className="max-w-[1440px] w-full mx-auto flex-1 min-h-0 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 relative h-full max-h-[62vh] sm:max-h-[68vh] flex items-center justify-center bg-[#0F1913] rounded-xl border border-white/10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <ResilientImage
                    src={currentItem.image}
                    alt={currentItem.alt}
                    fallbackTitle={currentItem.title}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A110D]/80 hover:bg-[#1B4D3E] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A110D]/80 hover:bg-[#1B4D3E] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Project Details */}
            <div className="lg:col-span-4 text-white flex flex-col justify-center">
              <div className="text-xs font-medium text-[#A3B18A] mb-2">
                {currentItem.materials}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                {currentItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#CDD6CA] leading-relaxed mb-6">
                {currentItem.description}
              </p>

              <button
                type="button"
                onClick={() => onEnquireProject(currentItem)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4D7C0F] hover:bg-[#3F660C] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Enquire About Similar Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Thumbnail Filmstrip Slider */}
          <div className="max-w-[1440px] w-full mx-auto overflow-x-auto pb-1">
            <div className="flex items-center gap-2.5 min-w-max">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`View ${item.title}`}
                    className={`relative w-16 h-12 rounded-md overflow-hidden border transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isSelected
                        ? 'border-[#84CC16] ring-2 ring-[#84CC16]/60 opacity-100 scale-105'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
