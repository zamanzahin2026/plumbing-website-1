import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getLocalAssetUrl, getRemoteAssetUrl } from '../../data/siteData';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  file: string;
  alt: string;
  eager?: boolean;
  highPriority?: boolean;
}

/**
 * Loads the downloaded /public/images/<file> first and seamlessly falls back
 * to the Framer CDN hotlink if a local file is unavailable.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  file,
  alt,
  eager = false,
  highPriority = false,
  className = '',
  ...rest
}) => {
  const [src, setSrc] = useState(() => getLocalAssetUrl(file));
  const fallbackRef = useRef(false);

  const handleError = () => {
    if (!fallbackRef.current) {
      fallbackRef.current = true;
      setSrc(getRemoteAssetUrl(file));
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...(highPriority ? { fetchPriority: 'high' as const } : {})}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
};

interface BrandLogoProps {
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false }) => {
  return (
    <a
      href="#hero"
      className="inline-flex items-center gap-2.5 group rounded-md focus-visible:outline-accent"
      aria-label="Hydrowell Plumbing — Home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-[10px] transition-colors duration-200 ${
          inverted ? 'bg-white/10 text-accent-bright' : 'bg-brand-navy text-white'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2.75C12 2.75 6 9.35 6 14.15C6 17.52 8.69 20.25 12 20.25C15.31 20.25 18 17.52 18 14.15C18 9.35 12 2.75 12 2.75Z"
            fill="currentColor"
          />
          <path
            d="M9.6 14.4C9.6 15.85 10.65 17 12.1 17.2"
            stroke={inverted ? '#131D2E' : '#CE6837'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[20px] font-bold tracking-[-0.03em] ${
            inverted ? 'text-white' : 'text-brand-navy'
          }`}
        >
          Hydrowell
        </span>
        <span
          className={`font-heading text-[9px] font-semibold uppercase tracking-[0.26em] mt-0.5 ${
            inverted ? 'text-white/70' : 'text-brand-navy/75'
          }`}
        >
          PLUMBING
        </span>
      </span>
    </a>
  );
};

interface EyebrowBadgeProps {
  text: string;
  dark?: boolean;
  className?: string;
}

export const EyebrowBadge: React.FC<EyebrowBadgeProps> = ({
  text,
  dark = false,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-heading text-[12px] md:text-[13px] font-medium uppercase tracking-[0.5px] ${
        dark
          ? 'bg-accent/20 text-[#FF9457] border border-accent/30'
          : 'bg-[rgba(206,104,55,0.14)] text-accent'
      } ${className}`}
    >
      <span
        className={`inline-flex h-2 w-2 rotate-45 rounded-[2px] ${
          dark ? 'bg-accent-bright' : 'bg-accent'
        }`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </span>
  );
};

interface PrimaryButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  href,
  external = false,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
  disabled = false,
}) => {
  const inner = (
    <>
      <span className="px-1">{label}</span>
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-white text-accent transition-transform duration-[250ms] ease-out group-hover:translate-x-0.5 group-hover:rotate-45"
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
      </span>
    </>
  );

  const baseClasses = `group inline-flex items-center ${
    fullWidth ? 'w-full justify-between' : 'justify-center gap-3'
  } rounded-[10px] bg-accent hover:bg-[#b8582a] disabled:opacity-60 disabled:pointer-events-none text-white font-heading font-medium text-[14px] pl-4 pr-2 py-2 min-h-[44px] shadow-soft transition-all duration-[250ms] ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClasses}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {inner}
    </button>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  duration = 2000,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);
  const lastTargetRef = useRef(target);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (!inView) return;

    const startVal = lastTargetRef.current !== target ? 0 : 0;
    lastTargetRef.current = target;
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
};
