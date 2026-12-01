import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { PRICING_DATA, type PricingVariant } from '../data/siteData';
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  EyebrowBadge,
  PrimaryButton,
  Reveal,
} from './ui/Primitives';

export const PricingSection: React.FC = () => {
  const [selectedVariantId, setSelectedVariantId] = useState<PricingVariant['id']>('residential');
  const prefersReduced = useReducedMotion();

  const currentVariant =
    PRICING_DATA.variants.find((v) => v.id === selectedVariantId) ?? PRICING_DATA.variants[0];

  return (
    <section id="pricing" className="py-20 md:py-[100px] bg-page">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[660px] text-center flex flex-col items-center">
          <Reveal>
            <EyebrowBadge text={PRICING_DATA.eyebrow} />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-h2 text-navy mt-4">{PRICING_DATA.h2}</h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-[16px] leading-[1.6] text-navy/80">
              {PRICING_DATA.body}
            </p>
          </Reveal>

          {/* Segmented Pill Toggle with sliding layoutId indicator */}
          <Reveal delay={0.2}>
            <div
              role="tablist"
              aria-label="Service pricing category"
              className="mt-7 inline-flex items-center rounded-full bg-warm p-1.5 border border-navy/10 shadow-inner"
            >
              {PRICING_DATA.variants.map((variant) => {
                const isActive = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`relative rounded-full px-5 py-2 font-heading text-[13.5px] font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pricing-plan-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-navy shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* 3 Pricing Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVariant.id}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
          >
            {currentVariant.plans.map((plan, idx) => {
              const isDark = Boolean(plan.highlight);
              return (
                <motion.div
                  key={`${currentVariant.id}-${plan.name}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.7, ease: EASE_OUT_EXPO, delay: idx * 0.1 }
                  }
                  className={`rounded-[20px] p-7 md:p-8 flex flex-col justify-between border transition-all duration-300 ease-out hover:-translate-y-2 hover:border-accent motion-reduce:hover:translate-y-0 ${
                    isDark
                      ? 'bg-navy text-white border-navy shadow-soft-lg'
                      : 'bg-white text-navy border-navy/10 shadow-soft'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-[22px] font-semibold leading-snug">
                        {plan.name}
                      </h3>
                      {isDark && (
                        <span className="rounded-full bg-accent/20 border border-accent/40 px-3 py-1 font-heading text-[11px] font-medium uppercase tracking-wider text-accent-bright">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-[14.5px] ${
                        isDark ? 'text-white/75' : 'text-navy/70'
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 pb-6 border-b border-current/10">
                      <span
                        className={`font-heading text-[44px] md:text-[48px] font-semibold leading-none tracking-[-2px] ${
                          isDark ? 'text-accent-bright' : 'text-navy'
                        }`}
                      >
                        <AnimatedCounter
                          target={plan.priceAmount}
                          prefix="$"
                          duration={1000}
                        />
                      </span>
                      <span
                        className={`text-[14px] ${
                          isDark ? 'text-white/65' : 'text-navy/60'
                        }`}
                      >
                        / {plan.prefix}
                      </span>
                    </div>

                    <ul className="mt-6 flex flex-col gap-3.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isDark
                                ? 'bg-accent/25 text-accent-bright'
                                : 'bg-[rgba(206,104,55,0.14)] text-accent'
                            }`}
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>
                          <span
                            className={`text-[15px] leading-snug ${
                              isDark ? 'text-white/90' : 'text-navy/85'
                            }`}
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <PrimaryButton label={plan.button} href="#cta" fullWidth />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* 3 Reassurance Badges */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-5">
            {PRICING_DATA.badges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-soft border border-navy/5 font-heading text-[13px] font-medium text-navy"
              >
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
