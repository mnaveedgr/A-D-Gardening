import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, ServiceItem } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ServicesBentoProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({ onSelectService }) => {
  const featured = SERVICES.slice(0, 2);
  const secondary = SERVICES.slice(2);

  const renderCard = (service: ServiceItem, index: number, isFeatured: boolean) => (
    <motion.article
      key={service.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group bg-white border border-[#DCE2DA] rounded-xl overflow-hidden flex flex-col ${
        isFeatured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Image Surface */}
      <div
        className={`relative overflow-hidden bg-[#E8EDE6] ${
          isFeatured
            ? 'lg:col-span-6 h-64 sm:h-72 lg:h-full lg:min-h-[340px]'
            : 'h-60 sm:h-64'
        }`}
      >
        <ResilientImage
          src={service.image}
          alt={service.alt}
          fallbackTitle={service.title}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] will-change-transform"
        />
      </div>

      {/* Content Surface */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between flex-1 ${
          isFeatured ? 'lg:col-span-6' : ''
        }`}
      >
        <div>
          <div className="font-mono text-xs font-medium text-[#1B4D3E] tabular-nums mb-2">
            {service.number}
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141D18] tracking-tight mb-3">
            {service.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#4A574F] leading-relaxed mb-5">
            {service.summary}
          </p>

          <ul className="space-y-2 mb-6">
            {service.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2.5 text-sm text-[#2A3B31]"
              >
                <Check className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" strokeWidth={2.2} />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#EDF1EC] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] hover:text-[#113329] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded-sm"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F7F8F6]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="text-xs font-medium text-[#1B4D3E] tracking-wide mb-3">
              Services · Free Design &amp; Planning Included
            </div>
            <h2
              className="font-display font-bold text-[#141D18] tracking-tight leading-[1.1]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {BUSINESS_INFO.exceedingHeading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#4A574F] leading-relaxed">
              {BUSINESS_INFO.exceedingParagraph}
            </p>
          </div>
        </div>

        {/* Marquee Services Row (Featured 2-Column Asymmetric Split Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featured.map((service, idx) => renderCard(service, idx, true))}
        </div>

        {/* Secondary Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {secondary.map((service, idx) => renderCard(service, idx + 2, false))}
        </div>
      </div>
    </section>
  );
};
