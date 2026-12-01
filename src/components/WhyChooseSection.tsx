import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CAL_BOOKING_URL, WHY_CHOOSE_DATA } from '../data/siteData';
import { EASE_OUT_EXPO, EyebrowBadge, PrimaryButton, Reveal, SmartImage } from './ui/Primitives';

export const WhyChooseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      id="why-choose"
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-[104px] bg-navy text-white"
    >
      {/* Parallax Background Photo + Dark Overlay */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-y-[12%] inset-x-0 z-0"
      >
        <SmartImage
          file={WHY_CHOOSE_DATA.backgroundImage}
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(19,29,46,0.82) 0%, rgba(19,29,46,0.72) 50%, rgba(19,29,46,0.88) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <EyebrowBadge text={WHY_CHOOSE_DATA.eyebrow} dark />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-h2 text-white mt-4">{WHY_CHOOSE_DATA.h2}</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right">
            <Reveal delay={0.14}>
              <p className="text-[16px] leading-[1.6] text-white/80 max-w-[420px]">
                {WHY_CHOOSE_DATA.body}
              </p>
              <div className="mt-5">
                <PrimaryButton label="Book A Call" href={CAL_BOOKING_URL} external />
              </div>
            </Reveal>
          </div>
        </div>

        {/* 5 Feature Cards (3 + 2 balanced responsive grid) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {WHY_CHOOSE_DATA.features.map((feat, idx) => {
            const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={feat.title}
                initial={prefersReduced ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.7, ease: EASE_OUT_EXPO, delay: idx * 0.09 }
                }
                className={`${colSpan} rounded-[20px] border border-white/15 bg-white/10 backdrop-blur-[16px] p-6 md:p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent hover:bg-white/[0.13] motion-reduce:hover:translate-y-0`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(206,104,55,0.22)] border border-accent/40 overflow-hidden">
                  <SmartImage
                    file={feat.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-7 w-7 object-cover rounded-full"
                  />
                </div>
                <h3 className="mt-5 font-heading text-[20px] font-semibold text-white leading-snug">
                  {feat.title}
                </h3>
                <p className="mt-2 font-heading text-[14px] font-medium text-accent-bright">
                  {feat.desc}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/75">
                  {feat.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
