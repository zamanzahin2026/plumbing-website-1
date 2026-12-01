import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/siteData';
import { EyebrowBadge, Reveal, SmartImage } from './ui/Primitives';

export const TestimonialsSection: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const renderCard = (
    review: (typeof TESTIMONIALS_DATA.reviews)[number],
    keyPrefix: string,
    isDuplicate = false
  ) => (
    <article
      key={`${keyPrefix}-${review.name}`}
      aria-hidden={isDuplicate || undefined}
      className="w-[310px] sm:w-[340px] shrink-0 rounded-[20px] bg-white p-6 shadow-soft border border-navy/5 flex flex-col justify-between"
    >
      <div>
        <div
          className="flex items-center gap-1 text-[#F59E0B]"
          aria-label={isDuplicate ? undefined : '5 out of 5 stars'}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-[1.62] text-navy/85">
          “{review.text}”
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 pt-4 border-t border-navy/5">
        <SmartImage
          file={review.avatar}
          alt={isDuplicate ? '' : review.name}
          className="h-11 w-11 rounded-full object-cover shrink-0 border border-warm"
        />
        <div className="leading-tight">
          <div className="font-heading text-[14px] font-semibold text-navy">
            {review.name}
          </div>
          <div className="text-[12.5px] text-navy/65">{review.city}</div>
        </div>
      </div>
    </article>
  );

  return (
    <section id="testimonials" className="py-20 md:py-[100px] bg-warm-alt overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[660px] text-center flex flex-col items-center">
          <Reveal>
            <EyebrowBadge text={TESTIMONIALS_DATA.eyebrow} />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-h2 text-navy mt-4">{TESTIMONIALS_DATA.h2}</h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-3 text-[16px] text-navy/80">{TESTIMONIALS_DATA.body}</p>
          </Reveal>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="mt-12 mx-auto max-w-[1440px] px-2 sm:px-6">
        <div className="hw-marquee-viewport hw-marquee-mask overflow-hidden py-4">
          <div
            className="hw-marquee-track"
            data-running={!paused && !prefersReduced ? 'true' : 'false'}
            style={
              prefersReduced
                ? {
                    flexWrap: 'wrap',
                    width: '100%',
                    justifyContent: 'center',
                  }
                : undefined
            }
          >
            {TESTIMONIALS_DATA.reviews.map((review) => renderCard(review, 'primary'))}
            {!prefersReduced &&
              TESTIMONIALS_DATA.reviews.map((review) =>
                renderCard(review, 'duplicate', true)
              )}
          </div>
        </div>

        {/* Accessible Pause/Play control for WCAG 2.2.2 */}
        {!prefersReduced && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/80 px-4 py-2 font-heading text-[12.5px] font-medium text-navy hover:bg-white transition-colors duration-200"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Play reviews</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Pause reviews</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
