import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from './ui/Primitives';

interface ImageCompareSliderProps {
  beforeFile: string;
  afterFile: string;
  title: string;
}

export const ImageCompareSlider: React.FC<ImageCompareSliderProps> = ({
  beforeFile,
  afterFile,
  title,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.45 });
  const prefersReduced = useReducedMotion();

  const [position, setPosition] = useState(50);
  const hasInteractedRef = useRef(false);
  const isDraggingRef = useRef(false);

  // Auto-sweep intro hint when scrolled into view: 50% -> 30% -> 70% -> 50% over 1.6s
  useEffect(() => {
    if (!inView || prefersReduced || hasInteractedRef.current) return;

    const controls = animate(50, [50, 30, 70, 50], {
      duration: 1.6,
      times: [0, 0.3, 0.72, 1],
      ease: 'easeInOut',
      onUpdate: (latest) => {
        if (!hasInteractedRef.current) {
          setPosition(latest);
        }
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced]);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      hasInteractedRef.current = true;
      setPosition((p) => Math.max(2, p - 2));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      hasInteractedRef.current = true;
      setPosition((p) => Math.min(98, p + 2));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${title}. Use left or right arrow keys to adjust.`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative h-[280px] sm:h-[327px] w-full overflow-hidden rounded-[16px] bg-warm-alt select-none touch-none cursor-ew-resize"
    >
      {/* After Image (base layer) */}
      <SmartImage
        file={afterFile}
        alt={`${title} — After plumbing work`}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (top layer clipped from right) */}
      <div
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <SmartImage
          file={beforeFile}
          alt={`${title} — Before plumbing work`}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Before / After Pill Labels */}
      <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-navy/75 backdrop-blur-md px-3 py-1 font-heading text-[11px] font-medium uppercase tracking-wider text-white">
        Before
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-accent/90 backdrop-blur-md px-3 py-1 font-heading text-[11px] font-medium uppercase tracking-wider text-white">
        After
      </span>

      {/* 2px Vertical Divider + 44px Circular Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        style={{ left: `${position}%` }}
      >
        <div className="h-full w-[2px] bg-white shadow-[0_0_8px_rgba(19,29,46,0.3)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-[0_6px_20px_rgba(19,29,46,0.22)] border border-navy/10">
          <ChevronLeft className="h-4 w-4 -mr-0.5 stroke-[2.5]" />
          <ChevronRight className="h-4 w-4 -ml-0.5 stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
};
