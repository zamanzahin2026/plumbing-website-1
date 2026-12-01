import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_DATA } from '../data/siteData';
import { EyebrowBadge, PrimaryButton, Reveal } from './ui/Primitives';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-20 md:py-[100px] bg-warm">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <EyebrowBadge text={FAQ_DATA.eyebrow} />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-h2 text-navy mt-4">{FAQ_DATA.h2}</h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 text-[16px] leading-[1.6] text-navy/80 max-w-[420px]">
                {FAQ_DATA.body}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6">
                <PrimaryButton label={FAQ_DATA.button} href="#cta" />
              </div>
            </Reveal>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {FAQ_DATA.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <Reveal key={item.question} delay={idx * 0.04}>
                  <div
                    className={`rounded-[16px] bg-white border transition-colors duration-200 shadow-soft ${
                      isOpen
                        ? 'border-accent/60'
                        : 'border-navy/5 hover:border-accent'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 md:px-6 text-left rounded-[16px]"
                      >
                        <span className="font-heading text-[16px] md:text-[17px] font-semibold text-navy leading-snug">
                          {item.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                            isOpen
                              ? 'bg-accent text-white'
                              : 'bg-page text-navy'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus
                            className={`h-4 w-4 transition-transform duration-300 ease-out ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          key="content"
                          initial={
                            prefersReduced
                              ? { opacity: 1, height: 'auto' }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 text-[15px] leading-[1.65] text-navy/80">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
            {/* Hidden spacer to stabilize section scroll anchor */}
            <div aria-hidden="true" className="h-1 pointer-events-none select-none" />
          </div>
        </div>
      </div>
    </section>
  );
};
