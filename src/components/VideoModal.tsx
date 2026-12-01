import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, X } from 'lucide-react';
import { CAL_BOOKING_URL } from '../data/siteData';
import { PrimaryButton, SmartImage } from './ui/Primitives';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

const CHAPTERS = [
  {
    time: '0:00',
    title: 'Rapid 30-Minute Dispatch',
    caption: 'Our Austin-based master plumbers arrive fully stocked for same-day diagnostics and repair.',
    image: 'vSbdsH4odljSTYojfymHJDwnBk.png',
  },
  {
    time: '0:42',
    title: 'Precision Leak & Pipe Craftsmanship',
    caption: 'Acoustic sensors, HD drain cameras, and durable copper & PEX installations built to last.',
    image: '2qnzxz4SjImzqcTYtiqtLBIvqgc.png',
  },
  {
    time: '1:25',
    title: 'Transparent Flat-Rate Care',
    caption: 'Upfront pricing before any work begins, spotless cleanup, and a 100% satisfaction guarantee.',
    image: 'w8HEK3by3CWbmklow37uxTL0vWI.png',
  },
];

export const VideoModal: React.FC<VideoModalProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 120 seconds

  // Open/close native <dialog> top-layer modal cleanly
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setProgress(0);
      setPlaying(true);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light dismiss for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  // Playback timer while open
  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 120) {
          setPlaying(false);
          return 120;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const activeChapterIdx = progress < 42 ? 0 : progress < 85 ? 1 : 2;
  const activeChapter = CHAPTERS[activeChapterIdx];
  const mins = Math.floor(progress / 60);
  const secs = String(progress % 60).padStart(2, '0');

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="story-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[820px] rounded-[20px] bg-navy text-white p-0 shadow-2xl border border-white/15 overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div>
          <span className="font-heading text-[11px] uppercase tracking-[0.8px] text-accent-bright font-medium">
            2 Min Company Story
          </span>
          <h1 id="story-dialog-title" className="font-heading text-[20px] font-semibold text-white">
            Inside Hydrowell Plumbing
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close video story"
          autoFocus
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors duration-200"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Story Visual Stage */}
      <div className="relative aspect-video w-full bg-[#0b121e] overflow-hidden">
        <SmartImage
          file={activeChapter.image}
          alt={activeChapter.title}
          className="h-full w-full object-cover opacity-80 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

        <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/90 px-3 py-1 font-heading text-[11px] font-medium uppercase tracking-wider text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Chapter {activeChapterIdx + 1} of 3</span>
          </div>
          <h2 className="font-heading text-[22px] md:text-[26px] font-semibold text-white">
            {activeChapter.title}
          </h2>
          <p className="max-w-xl text-[14px] md:text-[15px] text-white/85">
            {activeChapter.caption}
          </p>

          {/* Scrub Bar + Controls */}
          <div className="mt-2 flex flex-wrap items-center gap-3 pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={() => {
                if (progress >= 120) setProgress(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? 'Pause story playback' : 'Play story playback'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy hover:bg-accent hover:text-white transition-colors duration-200"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setProgress(0);
                setPlaying(true);
              }}
              aria-label="Restart story"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <input
              type="range"
              min={0}
              max={120}
              value={progress}
              aria-label="Video story timeline"
              onChange={(e) => setProgress(Number(e.target.value))}
              className="flex-1 accent-accent cursor-pointer"
            />

            <span className="font-heading text-[12px] tabular-nums text-white/80">
              {mins}:{secs} / 2:00
            </span>
          </div>
        </div>
      </div>

      {/* Chapter selector + CTA footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0f1827] px-6 py-4">
        <div className="flex flex-wrap gap-2">
          {CHAPTERS.map((ch, idx) => {
            const seconds = idx === 0 ? 0 : idx === 1 ? 42 : 85;
            const active = activeChapterIdx === idx;
            return (
              <button
                key={ch.title}
                type="button"
                onClick={() => {
                  setProgress(seconds);
                  setPlaying(true);
                }}
                className={`rounded-lg px-3 py-1.5 font-heading text-[12px] font-medium transition-colors duration-200 ${
                  active
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                }`}
              >
                {ch.time} {ch.title}
              </button>
            );
          })}
        </div>
        <PrimaryButton label="Book A Call" href={CAL_BOOKING_URL} external />
      </div>
    </dialog>
  );
};
