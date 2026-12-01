import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HERO_DATA, NAV_LINKS } from '../data/siteData';
import { HeroBookCallButton } from './HeroBookCallButton';
import { SmartImage } from './ui/Primitives';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[93px] bg-[#FDFCFB]/85 backdrop-blur-[10px]">
      <div className="mx-auto flex h-full w-full max-w-[1425px] items-center justify-between px-5 md:px-[40px] py-[20px]">
        {/* Brand Logo: 40x53 mark + 8px gap + Hydrowell / PLUMBING */}
        <a
          href="#hero"
          className="inline-flex items-center gap-[8px] shrink-0 rounded-md"
          aria-label="Hydrowell Plumbing — Home"
        >
          <SmartImage
            file={HERO_DATA.logoMark}
            alt=""
            eager
            className="h-[53px] w-[40px] object-contain shrink-0"
          />
          <span className="flex flex-col">
            <span className="font-sans text-[24px] font-bold leading-[24px] tracking-[-0.48px] text-[#082D56]">
              Hydrowell
            </span>
            <span className="font-sans text-[12px] font-normal leading-[13.8px] tracking-[3.24px] uppercase text-[#082D56]">
              PLUMBING
            </span>
          </span>
        </a>

        {/* Centered Navigation Links (~571px block, 14px x-padding, 16px gap, slide-in underline) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-[16px]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative inline-flex items-center px-[14px] py-[8px] font-sans text-[14px] font-medium leading-[14px] text-[#131D2E] overflow-hidden"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2px] left-0 h-[2px] w-full -translate-x-full bg-[#131D2E] transition-transform duration-[250ms] ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
              />
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:flex items-center shrink-0">
          <HeroBookCallButton />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[10px] bg-white/80 backdrop-blur-md border border-navy/10 text-navy hover:bg-white transition-colors duration-200"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile full-width dropdown panel */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            key="mobile-nav"
            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#FDFCFB]/95 backdrop-blur-lg border-b border-navy/10"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-[1425px] flex flex-col gap-1 px-5 pt-2 pb-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleNavClick}
                  className="font-sans text-[15px] font-medium text-[#131D2E] hover:text-[#CE6837] hover:bg-white/70 rounded-[10px] px-3.5 py-3 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-1 border-t border-navy/10">
                <HeroBookCallButton />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
