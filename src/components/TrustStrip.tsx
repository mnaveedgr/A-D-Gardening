import React from 'react';
import { motion } from 'motion/react';
import { CORE_PILLARS } from '../data/siteContent';

export const TrustStrip: React.FC = () => {
  return (
    <section
      aria-label="Our Service Standards"
      className="bg-white border-b border-[#DCE2DA]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EBE4]">
          {CORE_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <div className="font-mono text-xs font-medium text-[#1B4D3E] tabular-nums mb-1.5">
                {pillar.number}
              </div>
              <h2 className="font-display text-base font-semibold text-[#141D18] mb-1">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#4A574F] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
