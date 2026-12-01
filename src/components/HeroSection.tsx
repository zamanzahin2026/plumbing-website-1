import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Award, BadgeCheck, Clock, Play, ShieldCheck, Siren, Star } from 'lucide-react';
import { HERO_DATA } from '../data/siteData';
import { HeroBookCallButton } from './HeroBookCallButton';
import { SmartImage } from './ui/Primitives';

interface HeroSectionProps {
  onOpenStory: () => void;
}

const EASE_HERO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TRUST_ICONS = {
  shield: ShieldCheck,
  clock: Clock,
  badge: BadgeCheck,
};

const STATS_ICONS = {
  emergency: Siren,
  shield: ShieldCheck,
  award: Award,
  star: Star,
};

const GLASS_CARD_SHADOW =
  '0 24px 80px rgba(0, 0, 0, 0.35), inset 0 2px 20px rgba(255, 255, 255, 0.72)';

const STATS_STRIP_SHADOW =
  'inset 0 2px 20px rgba(255, 255, 255, 0.72), 0 2px 36px -10px rgba(0, 0, 0, 0.25)';

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenStory }) => {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const enableParallax = isDesktop && !prefersReduced;

  const { scrollY } = useScroll();
  const clampedScrollY = useTransform(scrollY, [0, 700], [0, 700], { clamp: true });
  const smoothScrollY = useSpring(clampedScrollY, { stiffness: 120, damping: 24 });

  // Measured scroll parallax curves:
  // Testimonial card: +27px at 0, drifting upward by 0.11 * scrollY (~66px upward at scrollY=600)
  const testimonialParallaxY = useTransform(smoothScrollY, [0, 700], [27, 27 - 0.11 * 700]);
  // Trust card: 0 at 0, drifting upward by 0.12 * scrollY (-72px at scrollY=600)
  const trustParallaxY = useTransform(smoothScrollY, [0, 700], [0, -0.12 * 700]);
  // Wrapper counter-drift: +0.025 * scrollY
  const wrapperCounterDriftY = useTransform(smoothScrollY, [0, 700], [0, 0.025 * 700]);

  const descriptionWords = HERO_DATA.body.split(' ');

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#F5F1EB] pt-[100px] pb-[60px] lg:min-h-[1114px]"
    >
      {/* Background Stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 11.9%, #000 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, #000 11.9%, #000 100%)',
        }}
      >
        <motion.div
          initial={prefersReduced ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={
            prefersReduced ? { duration: 0 } : { duration: 1.6, ease: 'easeOut' }
          }
          className="h-full w-full"
        >
          <SmartImage
            file={HERO_DATA.backgroundImage}
            alt={HERO_DATA.backgroundAlt}
            eager
            highPriority
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Left Cream Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(90deg, #FDFCFB 0%, rgba(245,241,235,0.92) 28%, rgba(245,241,235,0.55) 35%, rgba(0,0,0,0) 44%)',
        }}
      />

      {/* Mobile/Tablet subtle top wash for text legibility when stacked */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#FDFCFB]/85 via-[#F5F1EB]/55 to-transparent lg:hidden"
      />

      {/* Bottom Fade into #F5F1EB */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(245,241,235,0) 74.52%, #F5F1EB 100%)',
        }}
      />

      {/* 1345px Content Container (40px side padding inside 1425px) */}
      <div className="relative z-10 mx-auto w-full max-w-[1425px] px-5 md:px-[40px]">
        {/* Hero Row (649px tall on desktop, starts at y=100) */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-0 lg:min-h-[649px]">
          {/* Left Copy Column (630px wide) */}
          <div className="w-full lg:w-[630px] pt-3 lg:pt-[58px] flex flex-col items-start gap-[24px]">
            {/* Eyebrow Pill */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.6, ease: EASE_HERO, delay: 0 }
              }
              className="inline-flex min-h-[29px] items-center gap-[8px] rounded-[60px] bg-white py-[6px] pl-[8px] pr-[14px]"
            >
              <span
                className="h-[8px] w-[8px] shrink-0 rounded-full bg-[#CE6837]"
                aria-hidden="true"
              />
              <span className="font-heading text-[14px] font-semibold leading-[16.8px] tracking-[-0.4px] uppercase text-[#CE6837]">
                {HERO_DATA.eyebrow}
              </span>
            </motion.div>

            {/* H1: 104px Poppins 500, 3 lines of 114.4px = 343px */}
            <h1 className="w-full lg:w-[630px] font-heading font-medium text-[44px] leading-[48.4px] md:text-[56px] md:leading-[61.6px] lg:text-[104px] lg:leading-[114.4px] tracking-[-1.8px] lg:tracking-[-2.5px]">
              {HERO_DATA.h1Lines.map((line, idx) => {
                const isAccent = idx === 2;
                return (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              duration: 0.8,
                              ease: EASE_HERO,
                              delay: 0.1 + idx * 0.08,
                            }
                      }
                      className={`block ${
                        isAccent
                          ? 'text-[#CE6837] lg:whitespace-nowrap'
                          : 'text-[#131D2E]'
                      }`}
                    >
                      {line}
                    </motion.span>
                  </span>
                );
              })}
            </h1>

            {/* Description: word-by-word entrance */}
            <p className="max-w-[466px] font-sans text-[17px] leading-[27px] md:text-[20px] md:leading-[32px] font-medium tracking-[-0.4px] text-[rgba(19,29,46,0.8)]">
              {descriptionWords.map((word, idx) => (
                <React.Fragment key={`${word}-${idx}`}>
                  <motion.span
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            duration: 0.5,
                            ease: EASE_HERO,
                            delay: 0.35 + idx * 0.025,
                          }
                    }
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                  {idx < descriptionWords.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </p>

            {/* Button Group: Primary Book A Call + Watch Our Story */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.6, ease: EASE_HERO, delay: 0.6 }
              }
              className="flex flex-wrap items-center gap-[24px] min-h-[51px]"
            >
              <HeroBookCallButton />

              <button
                type="button"
                onClick={onOpenStory}
                className="group inline-flex h-[46px] w-[184px] items-center gap-[10px] text-left rounded-[10px]"
              >
                <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(206,104,55,0.10)] text-[#CE6837] transition-all duration-200 group-hover:scale-[1.08] group-hover:bg-[rgba(206,104,55,0.18)] motion-reduce:group-hover:scale-100">
                  <Play className="h-[20px] w-[20px] fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-[7px]">
                  <span className="font-sans text-[16px] font-medium leading-[25.6px] tracking-[0.2px] text-[#131D2E]">
                    Watch Our Story
                  </span>
                  <span className="font-sans text-[13px] font-normal leading-[13px] tracking-[0.2px] text-[#131D2E]/45">
                    2 min video
                  </span>
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Visuals Column (592px wide at x=793) */}
          <div className="w-full lg:w-[592px] lg:pt-[40px] flex flex-col gap-6 lg:gap-[110px] relative">
            {/* Top Graphic (249x237) */}
            <motion.div
              style={enableParallax ? { y: wrapperCounterDriftY } : undefined}
              className="relative lg:h-[237px]"
            >
              <div className="lg:absolute lg:left-[-100px] lg:top-1/2 lg:-translate-y-1/2">
                <motion.div style={enableParallax ? { y: testimonialParallaxY } : undefined}>
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.9, ease: EASE_HERO, delay: 0.5 }
                    }
                    style={{ boxShadow: GLASS_CARD_SHADOW }}
                    className="w-full max-w-[280px] lg:w-[249px] lg:h-[237px] rounded-[24px] bg-[rgba(255,255,255,0.72)] backdrop-blur-[16px] p-[24px] flex flex-col gap-[12px]"
                  >
                    <div
                      className="font-sans text-[15px] font-normal leading-[18px] text-[#CE6837]"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </div>

                    <p className="w-full lg:w-[201px] font-sans text-[14px] font-medium leading-[22.4px] tracking-[0.2px] text-[#131D2E]">
                      {HERO_DATA.testimonial.quote}
                    </p>

                    <div className="h-[1px] w-full lg:w-[201px] bg-[#082D56]/[0.26]" />

                    <div className="flex items-center gap-[10px]">
                      <SmartImage
                        file={HERO_DATA.testimonial.avatar}
                        alt={HERO_DATA.testimonial.name}
                        eager
                        className="h-[44px] w-[44px] shrink-0 rounded-full object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="font-sans text-[16px] font-medium leading-[25.6px] text-[#082D56]">
                          {HERO_DATA.testimonial.name}
                        </span>
                        <span className="font-sans text-[12px] font-normal leading-[12px] text-[rgba(19,29,46,0.8)]">
                          {HERO_DATA.testimonial.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Bottom Graphic (592x246, content right-aligned to x=1385) */}
            <motion.div
              style={enableParallax ? { y: wrapperCounterDriftY } : undefined}
              className="flex lg:justify-end"
            >
              <motion.div style={enableParallax ? { y: trustParallaxY } : undefined}>
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.9, ease: EASE_HERO, delay: 0.7 }
                  }
                  style={{ boxShadow: GLASS_CARD_SHADOW }}
                  className="w-full max-w-[315px] lg:w-[315px] lg:h-[246px] rounded-[24px] bg-[rgba(255,255,255,0.72)] backdrop-blur-[16px] pt-[30px] pr-[40px] pb-[30px] pl-[30px] flex flex-col gap-[16px]"
                >
                  {HERO_DATA.trustRows.map((row, idx) => {
                    const Icon = TRUST_ICONS[row.icon];
                    return (
                      <React.Fragment key={row.label}>
                        <div className="flex h-[40px] items-center gap-[12px]">
                          <span
                            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[rgba(206,104,55,0.14)] text-[#CE6837]"
                            aria-hidden="true"
                          >
                            <Icon className="h-[24px] w-[24px]" />
                          </span>
                          <span className="font-sans text-[16px] font-medium leading-[25.6px] tracking-[0.2px] text-[#131D2E] whitespace-nowrap">
                            {row.label}
                          </span>
                        </div>
                        {idx < HERO_DATA.trustRows.length - 1 && (
                          <div className="h-[1px] w-full lg:w-[245px] bg-[rgba(207,104,56,0.3)]" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Stats Strip (y=849, width 1345, height 205) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.9, ease: EASE_HERO, delay: 0.9 }
          }
          style={{ boxShadow: STATS_STRIP_SHADOW }}
          className="mt-10 lg:mt-[100px] w-full lg:min-h-[205px] rounded-[10px] bg-[rgba(255,255,255,0.72)] backdrop-blur-[12px] p-[30px]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-x-[40px] lg:gap-y-0">
            {HERO_DATA.statsStrip.map((item, idx) => {
              const Icon = STATS_ICONS[item.icon];
              return (
                <div
                  key={item.title}
                  className={`relative flex flex-col items-start ${
                    idx > 0
                      ? "lg:before:content-[''] lg:before:absolute lg:before:-left-[20px] lg:before:inset-y-0 lg:before:w-[1px] lg:before:bg-[rgba(19,29,46,0.12)]"
                      : ''
                  }`}
                >
                  <span
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[rgba(206,104,55,0.14)] text-[#CE6837]"
                    aria-hidden="true"
                  >
                    <Icon className="h-[24px] w-[24px]" />
                  </span>
                  <h2 className="mt-[20px] font-sans text-[22px] font-medium leading-[26px] text-[#131D2E]">
                    {item.title}
                  </h2>
                  <p className="mt-[10px] max-w-[261px] font-sans text-[14px] font-normal leading-[22.4px] text-[rgba(19,29,46,0.8)]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
