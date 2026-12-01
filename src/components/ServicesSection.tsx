import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAL_BOOKING_URL, SERVICES_DATA } from '../data/siteData';
import { EASE_OUT_EXPO, EyebrowBadge, PrimaryButton, Reveal, SmartImage } from './ui/Primitives';

export const ServicesSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="py-20 md:py-[100px] bg-warm">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <EyebrowBadge text={SERVICES_DATA.eyebrow} />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-h2 text-navy mt-4">{SERVICES_DATA.h2}</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right">
            <Reveal delay={0.14}>
              <p className="text-[16px] leading-[1.6] text-navy/80 max-w-[420px]">
                {SERVICES_DATA.body}
              </p>
              <div className="mt-5">
                <PrimaryButton label="Book A Call" href={CAL_BOOKING_URL} external />
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3-Column Grid of 6 Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_DATA.cards.map((card, index) => (
            <motion.a
              key={card.title}
              href="#cta"
              initial={prefersReduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.7, ease: EASE_OUT_EXPO, delay: (index % 3) * 0.1 }
              }
              className="group flex flex-col rounded-[20px] bg-white p-4 shadow-soft border border-navy/5 transition-all duration-[400ms] ease-out hover:-translate-y-2 hover:shadow-soft-lg motion-reduce:hover:translate-y-0"
            >
              <div className="h-[280px] sm:h-[320px] lg:h-[366px] w-full overflow-hidden rounded-[16px] bg-warm-alt">
                <SmartImage
                  file={card.image}
                  alt={card.alt}
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                />
              </div>

              <div className="mt-5 px-1 pb-1 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-heading text-[20px] font-semibold text-navy leading-snug tracking-[-0.4px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-navy/75">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-page text-navy transition-all duration-[400ms] ease-out group-hover:bg-accent group-hover:text-white group-hover:rotate-45 motion-reduce:group-hover:rotate-0"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
