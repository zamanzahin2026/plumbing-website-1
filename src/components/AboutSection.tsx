import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_DATA, CAL_BOOKING_URL } from '../data/siteData';
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  EyebrowBadge,
  PrimaryButton,
  Reveal,
  SmartImage,
} from './ui/Primitives';

interface RevealImageProps {
  file: string;
  alt: string;
  delay?: number;
  className?: string;
}

const ClipRevealImage: React.FC<RevealImageProps> = ({
  file,
  alt,
  delay = 0,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`overflow-hidden rounded-[20px] ${className}`}>
        <SmartImage file={file} alt={alt} className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
      className={`overflow-hidden rounded-[20px] shadow-soft ${className}`}
    >
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
        className="h-full w-full"
      >
        <SmartImage file={file} alt={alt} className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-[100px] bg-page">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <Reveal delay={0}>
              <EyebrowBadge text={ABOUT_DATA.eyebrow} />
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="heading-h2 text-navy mt-4">{ABOUT_DATA.h2}</h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-5 text-[16px] leading-[1.68] text-navy/80">
                {ABOUT_DATA.body}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <blockquote className="mt-6 rounded-[16px] bg-warm border-l-4 border-accent px-5 py-4">
                <p className="text-[15px] leading-[1.6] text-navy/90 italic">
                  {ABOUT_DATA.missionQuote}
                </p>
                <footer className="mt-2 font-heading text-[13px] font-semibold text-accent">
                  — {ABOUT_DATA.missionAuthor}
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-7">
                <PrimaryButton label="Book A Call" href={CAL_BOOKING_URL} external />
              </div>
            </Reveal>
          </div>

          {/* Right Collage Column */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 md:gap-5 items-stretch">
              <ClipRevealImage
                file={ABOUT_DATA.images[0].file}
                alt={ABOUT_DATA.images[0].alt}
                delay={0.05}
                className="h-[280px] sm:h-[360px] md:h-[420px]"
              />
              <ClipRevealImage
                file={ABOUT_DATA.images[1].file}
                alt={ABOUT_DATA.images[1].alt}
                delay={0.18}
                className="h-[280px] sm:h-[360px] md:h-[420px] mt-6 md:mt-10"
              />
            </div>
          </div>
        </div>

        {/* Stat Cards Grid Below */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ABOUT_DATA.stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.1}>
              <div className="rounded-[20px] bg-white p-7 shadow-soft border border-navy/5">
                <div className="font-heading text-[44px] md:text-[50px] font-semibold leading-none tracking-[-2px] text-accent">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} duration={2000} />
                </div>
                <div className="mt-3 font-heading text-[18px] font-semibold text-navy">
                  {stat.label}
                </div>
                <p className="mt-1 text-[14.5px] text-navy/70">{stat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
