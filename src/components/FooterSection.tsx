import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const FooterSection: React.FC = () => {
  const [subEmail, setSubEmail] = useState('');
  const [subError, setSubError] = useState<string | null>(null);
  const [subDone, setSubDone] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubError(null);
    const trimmed = subEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubDone(true);
    setSubEmail('');
  };

  return (
    <footer className="bg-[#0F1713] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-11 rounded-md overflow-hidden bg-white px-2.5 py-1 shrink-0">
                <ResilientImage
                  src="./assets/aistudio/DF03D588-03F5-4864-80F1-9EB3A3E83736_b730619a.png"
                  alt="A & D Gardening Services Ltd Logo"
                  fallbackTitle="A & D"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="font-display text-lg font-bold tracking-tight">
                {BUSINESS_INFO.companyName}
              </div>
            </div>
            <p className="text-sm text-[#BAC6B7] leading-relaxed max-w-md mb-5">
              {BUSINESS_INFO.tagline}. Professional landscaping, driveways, patios, turfing,
              fencing, and bespoke outdoor living spaces across Enfield and London.
            </p>
            <div className="space-y-1.5 text-sm text-[#D4DDD1]">
              <div>{BUSINESS_INFO.address}</div>
              <div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono hover:text-[#84CC16] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#84CC16] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-[#A3B18A] mb-4">Navigation</div>
            <ul className="space-y-2.5 text-sm text-[#D4DDD1]">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Pro Gallery
                </a>
              </li>
              <li>
                <a href="#hours" className="hover:text-white transition-colors">
                  Opening Hours
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Get In Touch &amp; Rate Us
                </a>
              </li>
            </ul>
          </div>

          {/* Subscribe Form */}
          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#A3B18A] mb-4">Subscribe Form</div>
            <p className="text-sm text-[#BAC6B7] leading-relaxed mb-4">
              Receive seasonal garden care tips and recent project updates from our Enfield team.
            </p>

            {subDone ? (
              <div
                role="status"
                className="flex items-center gap-2 p-3.5 rounded-lg bg-[#1B4D3E]/40 border border-[#84CC16]/40 text-sm text-white"
              >
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
                <span>Thanks for submitting!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="footer-subscribe" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-subscribe"
                    type="email"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2.5 bg-[#17241D] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#8E9B92] focus:outline-none focus:border-[#84CC16]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#4D7C0F] hover:bg-[#3F660C] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
                {subError && (
                  <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{subError}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E9B92]">
          <div>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.companyName}. All rights reserved.
          </div>
          <div>Enfield &amp; Greater London Landscaping Specialists</div>
        </div>
      </div>
    </footer>
  );
};
