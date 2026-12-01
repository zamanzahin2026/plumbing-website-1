import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { CAL_BOOKING_URL } from '../data/siteData';

interface HeroBookCallButtonProps {
  className?: string;
}

export const HeroBookCallButton: React.FC<HeroBookCallButtonProps> = ({ className = '' }) => {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <a
      href={CAL_BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative inline-flex h-[51px] w-[174px] shrink-0 items-center gap-[16px] overflow-hidden rounded-[10px] border border-white/10 bg-[#CE6837] py-[8px] pl-[24px] pr-[8px] select-none ${className}`}
    >
      {/* Expanding white background tile (43x43 -> 166x43 filling inner area) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ width: hovered ? 166 : 43 }}
        transition={transition}
        className="pointer-events-none absolute right-[3px] top-[3px] h-[43px] rounded-[10px] bg-white"
      />

      {/* Vertical text-roll label clipped to 26px height */}
      <span className="relative z-10 block h-[26px] w-[91px] overflow-hidden">
        <motion.span
          initial={false}
          animate={{ y: hovered && !prefersReduced ? -32 : 0 }}
          transition={transition}
          className="flex flex-col"
        >
          <span
            className={`block h-[26px] font-sans text-[16px] font-medium leading-[25.6px] tracking-[0.2px] whitespace-nowrap ${
              hovered && prefersReduced ? 'text-[#CE6837]' : 'text-white'
            }`}
          >
            Book A Call
          </span>
          <span
            aria-hidden="true"
            className="mt-[6px] block h-[26px] font-sans text-[16px] font-medium leading-[25.6px] tracking-[0.2px] text-[#CE6837] whitespace-nowrap"
          >
            Book A Call
          </span>
        </motion.span>
      </span>

      {/* Stationary 35x35 chevron box inside the right 43x43 tile */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[7px] top-[7px] z-20 flex h-[35px] w-[35px] items-center justify-center text-[#CE6837]"
      >
        <ChevronRight className="h-[15px] w-[15px] stroke-[2.4]" />
      </span>
    </a>
  );
};
