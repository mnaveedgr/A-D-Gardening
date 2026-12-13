import React, { useState, useEffect } from 'react';
import { CheckCircle2, ThumbsUp, ThumbsDown, Send, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteContent';

interface ContactAndRatingSectionProps {
  preselectedService: string;
}

interface SubmittedReview {
  recommend: 'Yes' | 'No';
  name: string;
  comment: string;
  submittedAt: string;
}

const STORAGE_KEY = 'ad_gardening_reviews_v1';

export const ContactAndRatingSection: React.FC<ContactAndRatingSectionProps> = ({
  preselectedService,
}) => {
  // Quote / Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Rate Us State
  const [recommend, setRecommend] = useState<'Yes' | 'No' | null>(null);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [recentReviews, setRecentReviews] = useState<SubmittedReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setQuoteSubmitted(false);
    }
  }, [preselectedService]);

  const validateAndSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name so we know who to address your quote to.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please provide a valid email address.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setFormError('Please enter a valid UK telephone or mobile number.');
      return;
    }

    if (!trimmedMessage) {
      setFormError('Please share a brief outline of your driveway, patio, or garden project.');
      return;
    }

    setQuoteSubmitted(true);
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRatingError(null);

    if (!recommend) {
      setRatingError('Please select Yes or No to let us know if you would recommend us.');
      return;
    }

    const newEntry: SubmittedReview = {
      recommend,
      name: reviewerName.trim() || 'Local Homeowner',
      comment: reviewComment.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...recentReviews].slice(0, 5);
    setRecentReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setRatingSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white border-t border-[#DCE2DA]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Get In Touch Form */}
          <div className="lg:col-span-7 bg-[#F7F8F6] border border-[#DCE2DA] rounded-xl p-7 sm:p-10">
            <div className="text-xs font-medium text-[#1B4D3E] tracking-wide mb-2">
              Get In Touch · Free No-Obligation Quotation
            </div>
            <h2
              className="font-display font-bold text-[#141D18] tracking-tight leading-[1.1] mb-3"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                textWrap: 'balance',
              }}
            >
              Request Your Free Site Survey &amp; Quote
            </h2>
            <p className="text-sm sm:text-base text-[#4A574F] leading-relaxed mb-7">
              {BUSINESS_INFO.companyName} is committed to exceeding your expectations. Questions,
              project ideas, or special requests? Reach out today or call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#1B4D3E] underline underline-offset-4 tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>

            {quoteSubmitted ? (
              <div
                role="status"
                className="bg-white border border-[#1B4D3E]/30 rounded-xl p-6 sm:p-8"
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141D18]">
                      Thanks for submitting, {name}!
                    </h3>
                    <p className="text-sm text-[#4A574F] mt-1">
                      Your enquiry for <span className="font-medium text-[#141D18]">{service}</span>{' '}
                      has been prepared. You can also send it straight via email or call us on{' '}
                      <span className="font-mono font-medium text-[#141D18] tabular-nums">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>{' '}
                      for same-day advice.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6EBE4]">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                      `Quote Request: ${service} - ${name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nPhone: ${phone}\nPostcode: ${postcode}\nService: ${service}\n\nProject Details:\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setPostcode('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#3B4740] hover:text-[#141D18] cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={validateAndSubmitQuote} noValidate className="space-y-5">
                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                    >
                      Telephone / Mobile *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 07449 697851"
                      className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.co.uk"
                      className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-postcode"
                      className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                    >
                      Postcode / Area
                    </label>
                    <input
                      id="quote-postcode"
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      placeholder="e.g. EN1 2JT"
                      className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                  >
                    Service or Project Interest
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    {preselectedService &&
                      !SERVICES.some((item) => item.title === preselectedService) && (
                        <option value={preselectedService}>{preselectedService}</option>
                      )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your driveway, patio, turfing, or fencing requirements..."
                    className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/20 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2"
                >
                  <span>Submit Enquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Rate Us ("How Did We Do?") */}
          <div
            id="rate-us"
            className="lg:col-span-5 bg-[#F7F8F6] border border-[#DCE2DA] rounded-xl p-7 sm:p-10"
          >
            <div className="text-xs font-medium text-[#1B4D3E] tracking-wide mb-2">
              Rate Us · Customer Feedback
            </div>
            <h3 className="font-display text-2xl font-bold text-[#141D18] tracking-tight mb-2">
              How Did We Do?
            </h3>
            <p className="text-sm text-[#4A574F] leading-relaxed mb-6">
              Would you recommend A &amp; D Gardening Services Ltd to your friends and
              neighbours?
            </p>

            {ratingSubmitted ? (
              <div
                role="status"
                className="bg-white border border-[#1B4D3E]/30 rounded-xl p-5 mb-6"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm text-[#141D18]">
                      Thanks for submitting!
                    </div>
                    <p className="text-xs text-[#4A574F] mt-1">
                      We appreciate you sharing your experience with our team.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRatingSubmitted(false);
                    setRecommend(null);
                    setReviewerName('');
                    setReviewComment('');
                  }}
                  className="mt-3 text-xs font-semibold text-[#1B4D3E] hover:underline cursor-pointer"
                >
                  Submit another rating
                </button>
              </div>
            ) : (
              <form onSubmit={handleRatingSubmit} className="space-y-4 mb-6">
                {ratingError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{ratingError}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRecommend('Yes')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                      recommend === 'Yes'
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                        : 'bg-white text-[#141D18] border-[#CED6CC] hover:border-[#1B4D3E]'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>Yes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecommend('No')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                      recommend === 'No'
                        ? 'bg-[#141D18] text-white border-[#141D18]'
                        : 'bg-white text-[#141D18] border-[#CED6CC] hover:border-[#141D18]'
                    }`}
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span>No</span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="reviewer-name"
                    className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="reviewer-name"
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g. Sarah T., Enfield"
                    className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-semibold text-[#2A3B31] mb-1.5"
                  >
                    Comments (Optional)
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share a quick note about your driveway, patio, or garden project..."
                    className="w-full px-4 py-2.5 bg-white border border-[#CED6CC] rounded-lg text-sm text-[#141D18] placeholder:text-[#7D8A82] focus:outline-none focus:border-[#1B4D3E] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 bg-[#141D18] hover:bg-[#1B4D3E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Submit Rating
                </button>
              </form>
            )}

            {/* Locally Submitted Feedback Feed (if any submitted by visitor) */}
            {recentReviews.length > 0 && (
              <div className="pt-5 border-t border-[#DCE2DA] space-y-3">
                <div className="text-xs font-semibold text-[#2A3B31]">
                  Recent Visitor Feedback
                </div>
                {recentReviews.map((rev, i) => (
                  <div
                    key={`${rev.name}-${i}`}
                    className="p-3.5 bg-white border border-[#E2E6E1] rounded-lg"
                  >
                    <div className="flex items-center justify-between text-xs text-[#4A574F] mb-1">
                      <span className="font-semibold text-[#141D18]">{rev.name}</span>
                      <span>
                        Recommends: {rev.recommend} · {rev.submittedAt}
                      </span>
                    </div>
                    {rev.comment && (
                      <p className="text-xs text-[#3B4740] leading-relaxed">{rev.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
