import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, LayoutGrid, GalleryHorizontalEnd } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';
import { LightboxSliderModal } from './LightboxSliderModal';

interface ProGallerySectionProps {
  onEnquireProject: (projectTitle: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Driveways',
  'Patios & Stone',
  'Lawns & Turf',
  'Fencing & Pergolas',
  'Steps & Walls',
];

export const ProGallerySection: React.FC<ProGallerySectionProps> = ({ onEnquireProject }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'slider'>('grid');
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleGridItems = showAllGrid ? filteredItems : filteredItems.slice(0, 9);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setCarouselOffset(0);
    setShowAllGrid(false);
    setLightboxIndex(null);
  };

  const nextCarousel = () => {
    setCarouselOffset((prev) => (prev + 1) % filteredItems.length);
  };

  const prevCarousel = () => {
    setCarouselOffset((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleEnquireFromModal = (item: GalleryItem) => {
    setLightboxIndex(null);
    onEnquireProject(`${item.title} (${item.category})`);
  };

  const featuredCarouselItem = filteredItems[carouselOffset] || filteredItems[0];

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white border-y border-[#DCE2DA]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Interactive Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-medium text-[#1B4D3E] tracking-wide mb-3">
              Pro Gallery · {GALLERY_ITEMS.length} Completed Projects
            </div>
            <h2
              className="font-display font-bold text-[#141D18] tracking-tight leading-[1.1]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Real Craftsmanship Across London
            </h2>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 p-1 bg-[#F1F4EF] border border-[#DCE2DA] rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#141D18] shadow-sm'
                  : 'text-[#4A574F] hover:text-[#141D18]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Gallery Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'slider'
                  ? 'bg-white text-[#141D18] shadow-sm'
                  : 'text-[#4A574F] hover:text-[#141D18]'
              }`}
            >
              <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              <span>Ultra Slider View</span>
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter gallery by landscaping category"
          className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-[#E6EBE4]"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                  isActive
                    ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                    : 'bg-[#F7F8F6] text-[#3B4740] border-[#DCE2DA] hover:border-[#1B4D3E]/50 hover:text-[#141D18]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#C5D1C2]' : 'text-[#6A7870]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mode 1: Ultra Interactive Slider View */}
        {viewMode === 'slider' && featuredCarouselItem ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F7F8F6] border border-[#DCE2DA] rounded-xl p-5 sm:p-8">
              <div className="lg:col-span-7 relative aspect-[4/3] rounded-xl overflow-hidden bg-[#141D18]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredCarouselItem.id}
                    initial={{ opacity: 0, x: 24, scale: 1.03 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <ResilientImage
                      src={featuredCarouselItem.image}
                      alt={featuredCarouselItem.alt}
                      fallbackTitle={featuredCarouselItem.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(carouselOffset)}
                  aria-label="Open fullscreen lightbox"
                  className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#0B140F]/80 hover:bg-[#1B4D3E] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4A574F] mb-3">
                    <span className="font-mono text-[#1B4D3E] font-semibold tabular-nums">
                      {String(carouselOffset + 1).padStart(2, '0')} /{' '}
                      {String(filteredItems.length).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredCarouselItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredCarouselItem.location}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141D18] tracking-tight mb-3">
                    {featuredCarouselItem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A574F] leading-relaxed mb-4">
                    {featuredCarouselItem.description}
                  </p>
                  <p className="text-xs font-medium text-[#1B4D3E] mb-8">
                    {featuredCarouselItem.materials}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DCE2DA]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevCarousel}
                      aria-label="Previous project"
                      className="w-11 h-11 rounded-lg border border-[#DCE2DA] bg-white hover:border-[#1B4D3E] text-[#141D18] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextCarousel}
                      aria-label="Next project"
                      className="w-11 h-11 rounded-lg border border-[#DCE2DA] bg-white hover:border-[#1B4D3E] text-[#141D18] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onEnquireProject(
                        `${featuredCarouselItem.title} (${featuredCarouselItem.category})`
                      )
                    }
                    className="px-5 py-2.5 bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Enquire About This Look
                  </button>
                </div>
              </div>
            </div>

            {/* Filmstrip Selector */}
            <div className="overflow-x-auto pb-2">
              <div className="flex items-center gap-3 min-w-max">
                {filteredItems.map((item, idx) => {
                  const active = idx === carouselOffset;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCarouselOffset(idx)}
                      className={`group relative w-28 h-20 rounded-lg overflow-hidden border transition-all cursor-pointer shrink-0 ${
                        active
                          ? 'border-[#1B4D3E] ring-2 ring-[#1B4D3E]/30'
                          : 'border-[#DCE2DA] opacity-70 hover:opacity-100'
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
          </div>
        ) : (
          /* Mode 2: Animated Project Grid */
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGridItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: (idx % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-[#F7F8F6] border border-[#DCE2DA] rounded-xl overflow-hidden hover:border-[#1B4D3E]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EDE6]">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                      <span className="text-xs font-medium text-white">
                        Click to enlarge in slider
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/90 text-[#141D18] flex items-center justify-center">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#4A574F] mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141D18] mb-1.5 group-hover:text-[#1B4D3E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A574F] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>

            {filteredItems.length > 9 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllGrid((prev) => !prev)}
                  className="px-7 py-3 bg-[#F7F8F6] hover:bg-[#E7ECE5] border border-[#DCE2DA] text-sm font-semibold text-[#141D18] rounded-lg transition-colors cursor-pointer"
                >
                  {showAllGrid
                    ? 'Show Fewer Projects'
                    : `Load All ${filteredItems.length} Projects`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <LightboxSliderModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onEnquireProject={handleEnquireFromModal}
      />
    </section>
  );
};
