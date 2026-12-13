import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, OPENING_HOURS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';
import pergolaPhoto from '../assets/images/pergola-sandstone-patio.jpg';

interface AboutHoursSectionProps {
  onRequestQuote: () => void;
}

export const AboutHoursSection: React.FC<AboutHoursSectionProps> = ({ onRequestQuote }) => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#F7F8F6]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Our Background + Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white border border-[#DCE2DA] rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="p-7 sm:p-10">
              <div className="text-xs font-medium text-[#1B4D3E] tracking-wide mb-3">
                About Us · {BUSINESS_INFO.tagline}
              </div>
              <h2
                className="font-display font-bold text-[#141D18] tracking-tight leading-[1.1] mb-4"
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                {BUSINESS_INFO.aboutHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#4A574F] leading-relaxed mb-6 max-w-[65ch]">
                {BUSINESS_INFO.aboutParagraph}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E6EBE4] mb-6">
                <div>
                  <div className="text-xs font-medium text-[#4A574F] mb-1">
                    Primary Service Area
                  </div>
                  <div className="text-sm font-semibold text-[#141D18]">
                    {BUSINESS_INFO.serviceArea}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4A574F] mb-1">
                    Design &amp; Quotations
                  </div>
                  <div className="text-sm font-semibold text-[#141D18]">
                    Free Design, Planning &amp; No-Obligation Quotes
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Call or Request Free Advice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="h-56 sm:h-64 overflow-hidden border-t border-[#DCE2DA]">
              <ResilientImage
                src={pergolaPhoto}
                alt="Completed Indian sandstone patio and custom timber pergola by A & D Gardening Services Ltd"
                fallbackTitle="A & D Gardening Services Ltd"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Opening Hours & Direct Contact */}
          <motion.div
            id="hours"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#14221B] text-white rounded-xl p-7 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#A3B18A] mb-3">
                <Clock className="w-4 h-4" />
                <span>Open 7 Days a Week</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                Opening Hours
              </h3>
              <p className="text-sm text-[#CDD6CA] leading-relaxed mb-7">
                Contact us seven days a week for free landscaping advice, site visits, and
                no-obligation quotations across London.
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10 mb-8">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{row.day}</div>
                      <div className="text-xs text-[#A3B18A]">{row.note}</div>
                    </div>
                    <div className="font-mono text-sm font-medium text-white tabular-nums whitespace-nowrap">
                      {row.hours}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#84CC16] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#A3B18A]">Registered Office</div>
                  <div className="text-sm font-medium text-white">
                    {BUSINESS_INFO.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#84CC16] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#A3B18A]">Direct Telephone</div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-mono text-base font-semibold text-white hover:text-[#84CC16] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#84CC16] shrink-0 mt-1" />
                <div className="min-w-0">
                  <div className="text-xs text-[#A3B18A]">Email Enquiries</div>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-sm font-medium text-white hover:text-[#84CC16] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
