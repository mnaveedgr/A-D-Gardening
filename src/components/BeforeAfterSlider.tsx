import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_PAIRS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const pair = BEFORE_AFTER_PAIRS[selectedPairIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section
      aria-label="Before and After Project Craftsmanship"
      className="py-20 sm:py-24 bg-[#111A15] text-white"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative & Project Switcher */}
          <div className="lg:col-span-5">
            <div className="text-xs font-medium text-[#A3B18A] tracking-wide mb-3">
              Craftsmanship &amp; Sub-Base Integrity
            </div>
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.1] mb-4"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Built Right Beneath the Surface
            </h2>
            <p className="text-sm sm:text-base text-[#CDD6CA] leading-relaxed mb-8">
              Drag the comparison handle to inspect how A &amp; D Gardening Services Ltd prepares
              compacted foundations, sharp sand screeds, and structural brick edging before laying
              the finished stone or block surface.
            </p>

            {/* Pair Selector Tabs */}
            <div className="space-y-3">
              {BEFORE_AFTER_PAIRS.map((item, idx) => {
                const active = idx === selectedPairIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedPairIndex(idx);
                      setSliderPos(52);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16] ${
                      active
                        ? 'bg-[#1B2B22] border-[#84CC16]/60'
                        : 'bg-[#15221B] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#A3B18A] mb-1">
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                      <span>{item.location}</span>
                    </div>
                    <div className="font-display text-base font-semibold text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#BAC6B7] leading-relaxed">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Split Comparison Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/15 select-none touch-none cursor-ew-resize bg-[#0C1510]"
            >
              {/* After Image (Base Layer) */}
              <ResilientImage
                src={pair.afterImage}
                alt={pair.afterAlt}
                fallbackTitle={pair.afterLabel}
                className="w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image (Clipped Overlay Layer) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <ResilientImage
                  src={pair.beforeImage}
                  alt={pair.beforeAlt}
                  fallbackTitle={pair.beforeLabel}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Corner Labels */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-md bg-[#0B140F]/85 backdrop-blur-sm border border-white/15 text-xs font-medium text-white pointer-events-none">
                {pair.beforeLabel}
              </div>
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-md bg-[#1B4D3E]/90 backdrop-blur-sm border border-white/20 text-xs font-medium text-white pointer-events-none">
                {pair.afterLabel}
              </div>

              {/* Divider Line & Tactile Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.65)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#141D18] shadow-lg flex items-center justify-center border border-[#1B4D3E]/20">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Accessible Keyboard Range Control */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="text-xs text-[#A3B18A]">
                Drag across image or adjust slider
              </span>
              <div className="flex items-center gap-3 w-48 sm:w-64">
                <label htmlFor="before-after-range" className="sr-only">
                  Before and After Comparison Percentage
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={4}
                  max={96}
                  value={Math.round(sliderPos)}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="w-full accent-[#84CC16] cursor-pointer"
                />
                <span className="text-xs font-mono text-[#D4DDD1] tabular-nums w-9 text-right">
                  {Math.round(sliderPos)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
