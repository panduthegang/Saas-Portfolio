import { useEffect, useState } from 'react';
import { NavStar } from './Icons';

interface LoadingScreenProps {
  onComplete: () => void;
}

const PROGRESS_DURATION_MS = 1850;
const HOLD_AT_COMPLETE_MS = 160;
const SPLIT_DURATION_MS = 850;
const REDUCED_MOTION_MS = 280;

const STIPPLE_BG = '/assets/hero-stipple-bg.jpg';

const CRITICAL_IMAGES = [
  '/assets/hero-stipple-bg.jpg',
  '/assets/harsh-portrait.jpg',
  '/assets/orrise-fragrance.jpg',
] as const;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'splitting' | 'done'>('loading');

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    window.scrollTo(0, 0);
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setPhase('splitting');
        window.setTimeout(() => {
          setPhase('done');
          onComplete();
        }, REDUCED_MOTION_MS);
      }, 150);
      return () => window.clearTimeout(timer);
    }

    let cancelled = false;
    let rafId = 0;
    let assetsReady = false;
    const startTime = performance.now();

    const readinessPromise = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      ...CRITICAL_IMAGES.map(preloadImage),
    ]);

    const safetyTimeout = window.setTimeout(() => {
      assetsReady = true;
    }, 2200);

    readinessPromise.then(() => {
      assetsReady = true;
    });

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / PROGRESS_DURATION_MS, 1);
      // Smooth editorial ease-in-out curve
      const eased =
        rawT < 0.5
          ? 2 * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const cap = assetsReady ? 1 : 0.94;
      const value = Math.min(eased, cap);
      setProgress(value);

      if (rawT >= 1 && assetsReady) {
        setProgress(1);
        window.setTimeout(() => {
          if (cancelled) return;
          setPhase('splitting');
          window.setTimeout(() => {
            if (cancelled) return;
            setPhase('done');
            onComplete();
          }, SPLIT_DURATION_MS);
        }, HOLD_AT_COMPLETE_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimeout);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';
  const percent = String(Math.round(progress * 100)).padStart(2, '0');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${percent} percent`}
      className={`fixed inset-0 z-50 overflow-hidden ${
        isSplitting ? 'pointer-events-none' : 'pointer-events-auto touch-none'
      }`}
    >
      {/* Top Split Curtain Half */}
      <div
        className={`loader-curtain-top absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-paper ${
          isSplitting ? 'loader-curtain-top-open' : ''
        }`}
      >
        <div className="relative h-[100dvh] w-full">
          <img
            src={STIPPLE_BG}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-95 select-none"
          />
          <div className="bg-header-stripe absolute inset-x-0 top-0 h-[14px] border-b border-cobalt/10" />
        </div>

        {/* Bottom-aligned brand typography resting right above the center seam */}
        <div
          className={`absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-6 pb-5 sm:px-10 sm:pb-7 lg:px-12 ${
            isSplitting ? 'loader-fade-out' : ''
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-2.5 text-cobalt/75 sm:mb-5">
              <NavStar className="h-[7px] w-[7px]" />
              <span className="font-mono text-[10.5px] font-medium tracking-[0.14em] sm:text-[11px]">
                PORTFOLIO · 2026
              </span>
              <NavStar className="h-[7px] w-[7px]" />
            </div>
            <p className="loader-title-enter font-serif text-[clamp(3.1rem,8.5vw,7.25rem)] leading-[0.88] font-normal tracking-[-0.03em] text-cobalt">
              Harsh Rathod
            </p>
          </div>
        </div>

        {/* Crisp bottom seam hairline */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-px bg-cobalt/18" />
      </div>

      {/* Bottom Split Curtain Half */}
      <div
        className={`loader-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-paper ${
          isSplitting ? 'loader-curtain-bottom-open' : ''
        }`}
      >
        <div className="relative h-[100dvh] w-full -translate-y-1/2">
          <img
            src={STIPPLE_BG}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-95 select-none"
          />
          <div className="absolute inset-x-0 bottom-0 h-[10px] bg-cobalt" />
        </div>

        {/* Crisp top seam hairline */}
        <div className="absolute inset-x-0 top-0 z-20 h-px bg-cobalt/18" />

        {/* Top-aligned metadata & tabular percentage right below the center seam */}
        <div
          className={`absolute inset-x-0 top-0 z-10 mx-auto max-w-[1440px] px-6 pt-5 sm:px-10 sm:pt-6 lg:px-12 ${
            isSplitting ? 'loader-fade-out' : ''
          }`}
        >
          <div className="flex items-start justify-between gap-4 font-mono text-[11px] font-medium tracking-[0.08em] text-cobalt sm:text-[11.5px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>BRAND &amp; PRODUCT DESIGN</span>
              <span aria-hidden="true" className="hidden text-cobalt/35 sm:inline">
                /
              </span>
              <span className="hidden text-cobalt/80 sm:inline">MUMBAI, IN</span>
            </div>

            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="availability-halo inline-block h-[5px] w-[5px] rounded-full bg-signal"
              />
              <span className="font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none tracking-[-0.02em] text-cobalt tabular-nums">
                {percent}
              </span>
              <span className="text-[10.5px] text-cobalt/70">%</span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center sm:hidden">
            <span className="font-mono text-[10.5px] tracking-[0.1em] text-cobalt/75">
              MUMBAI, IN
            </span>
          </div>
        </div>
      </div>

      {/* Center Cobalt Seam Progress Bar + Gliding 4-Point Sparkle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 ${
          isSplitting ? 'loader-seam-out' : ''
        }`}
      >
        <div className="relative h-[2px] w-full bg-transparent">
          <div
            className="h-full w-full origin-left bg-cobalt"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <span
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-cobalt"
          style={{ left: `${progress * 100}%` }}
        >
          <NavStar className="h-[13px] w-[13px] drop-shadow-[0_0_6px_rgba(0,75,184,0.35)]" />
        </span>
      </div>
    </div>
  );
}
