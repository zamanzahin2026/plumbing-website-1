import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { TRANSFORMATIONS_DATA } from '../data/siteData';
import { ImageCompareSlider } from './ImageCompareSlider';
import { EASE_OUT_EXPO, EyebrowBadge, PrimaryButton, Reveal } from './ui/Primitives';

export const TransformationsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="transformations" className="py-20 md:py-[100px] bg-page">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[680px] text-center flex flex-col items-center">
          <Reveal>
            <EyebrowBadge text={TRANSFORMATIONS_DATA.eyebrow} />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-h2 text-navy mt-4 whitespace-pre-line">
              {TRANSFORMATIONS_DATA.h2}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-[16px] leading-[1.6] text-navy/80">
              {TRANSFORMATIONS_DATA.body}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-6">
              <PrimaryButton label={TRANSFORMATIONS_DATA.button} href="#cta" />
            </div>
          </Reveal>
        </div>

        {/* 3 Case Study Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRANSFORMATIONS_DATA.cases.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={prefersReduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.7, ease: EASE_OUT_EXPO, delay: idx * 0.1 }
              }
              className="rounded-[20px] bg-white p-4 shadow-soft border border-navy/5 flex flex-col"
            >
              <ImageCompareSlider
                beforeFile={item.before}
                afterFile={item.after}
                title={item.title}
              />

              <div className="mt-5 px-1 pb-2">
                <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent font-heading">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.meta}</span>
                </div>
                <h3 className="mt-2 font-heading text-[20px] font-semibold text-navy leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-navy/75">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
