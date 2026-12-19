import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/services';

const STIPPLE_BG = '/assets/hero-stipple-bg.jpg';
const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HOVER_INTENT_MS = 85;
const TRANSITION_LOCK_MS = 280;

function ServicePreviewImage({
  item,
  isActive,
}: {
  item: ServiceItem;
  isActive: boolean;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [item.imageSrc]);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-cobalt px-6 text-center text-white">
        <span className="font-mono text-[11px] tracking-[0.06em] text-white/75 tabular-nums">
          {item.index}
        </span>
        <span className="mt-1.5 font-serif text-[26px] leading-tight">
          {item.title}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#dce6f7]">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="image-shimmer absolute inset-0 z-10 h-full w-full"
        />
      )}
      <motion.img
        ref={imgRef}
        src={item.imageSrc}
        alt={item.imageAlt}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setIsLoaded(true);
          setHasError(true);
        }}
        initial={false}
        animate={{
          opacity: isLoaded ? 1 : 0,
          scale: isLoaded ? (isActive ? 1 : 1.035) : 1.04,
        }}
        transition={{
          opacity: { duration: 0.42, ease: EASE_SILK },
          scale: { duration: 0.56, ease: EASE_SILK },
        }}
        className="h-full w-full object-cover object-center will-change-transform"
      />
    </div>
  );
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>('brand-identity');
  const hoverTimerRef = useRef<number | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const isLockedRef = useRef<boolean>(false);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const startTransitionLock = () => {
    isLockedRef.current = true;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
      lockTimerRef.current = null;
    }, TRANSITION_LOCK_MS);
  };

  useEffect(() => {
    SERVICES.forEach((service) => {
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = service.imageSrc;
    });

    return () => {
      clearHoverTimer();
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const activateImmediate = (id: string) => {
    clearHoverTimer();
    if (id === activeId) return;
    startTransitionLock();
    setActiveId(id);
  };

  const handlePointerEnter = (
    event: React.PointerEvent<HTMLElement>,
    id: string,
  ) => {
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
      return;
    }
    if (id === activeId) {
      clearHoverTimer();
      return;
    }
    // Ignore accidental synthetic enter events caused by neighboring rows shifting under a stationary cursor
    if (isLockedRef.current) {
      return;
    }

    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      startTransitionLock();
      setActiveId(id);
      hoverTimerRef.current = null;
    }, HOVER_INTENT_MS);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-[1440px] scroll-mt-[84px] px-4 py-12 sm:px-7 sm:py-16 lg:scroll-mt-[94px] lg:px-9 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(280px,37%)_1fr] lg:items-start lg:gap-12 xl:gap-16">
        {/* Left Column: Hatch Kicker + Editorial Intro */}
        <div className="lg:pt-2">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="services-heading"
              className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              SERVICES
            </h2>
          </div>

          <p className="mt-6 max-w-[330px] font-mono text-[13px] leading-[1.68] tracking-[0.005em] text-cobalt">
            Every service reflects a process where strategy meets design to
            deliver lasting impact.
          </p>
        </div>

        {/* Right Column: Framer Motion Zero-Jitter Accordion */}
        <div className="flex flex-col" onPointerLeave={clearHoverTimer}>
          {SERVICES.map((item, idx) => {
            const isActive = item.id === activeId;
            const panelId = `service-panel-${item.id}`;
            const triggerId = `service-trigger-${item.id}`;

            return (
              <motion.article
                key={item.id}
                onPointerEnter={(event) => handlePointerEnter(event, item.id)}
                initial={false}
                animate={{
                  borderColor: isActive
                    ? 'rgba(0, 75, 184, 0.82)'
                    : 'rgba(227, 225, 217, 1)',
                }}
                transition={{ duration: 0.34, ease: EASE_SILK }}
                className={`relative overflow-hidden rounded-[14px] border bg-paper ${
                  idx > 0 ? '-mt-px' : ''
                } ${isActive ? 'z-10' : 'z-0 hover:z-[5]'}`}
              >
                {/* Stippled halftone texture fades smoothly */}
                <motion.img
                  src={STIPPLE_BG}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  initial={false}
                  animate={{ opacity: isActive ? 0.95 : 0 }}
                  transition={{ duration: 0.42, ease: EASE_SILK }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
                />

                {/* Persistent trigger header row — fixed vertical height eliminates layout jump */}
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => activateImmediate(item.id)}
                  className={`relative z-10 flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cobalt sm:min-h-[78px] sm:px-7 ${
                    isActive ? '' : 'transition-colors duration-200 hover:bg-ice/40'
                  }`}
                >
                  <span className="shrink-0 font-mono text-[12px] tracking-[0.04em] text-cobalt tabular-nums">
                    {item.index}
                  </span>
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: isActive ? 0 : 1,
                      x: isActive ? -10 : 0,
                    }}
                    transition={{ duration: 0.28, ease: EASE_SILK }}
                    className="pointer-events-none font-serif text-[clamp(1.5rem,2.1vw,1.9rem)] leading-none font-normal tracking-[-0.015em] text-cobalt will-change-transform"
                  >
                    {item.title}
                  </motion.span>
                </button>

                {/* GPU-smoothed expandable panel */}
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{
                    height: isActive ? 'auto' : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{
                    height: { duration: 0.46, ease: EASE_SILK },
                    opacity: {
                      duration: isActive ? 0.34 : 0.2,
                      ease: EASE_SILK,
                    },
                  }}
                  className="relative z-10 overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-6 px-6 pt-0 pb-6 sm:grid-cols-[1fr_minmax(220px,46%)] sm:items-end sm:gap-7 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                    <motion.div
                      initial={false}
                      animate={{
                        y: isActive ? 0 : 12,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{
                        duration: 0.38,
                        delay: isActive ? 0.06 : 0,
                        ease: EASE_SILK,
                      }}
                      className="flex flex-col justify-end pb-1 will-change-transform"
                    >
                      <h3 className="font-serif text-[clamp(1.75rem,2.4vw,2.2rem)] leading-[1.08] font-normal tracking-[-0.02em] text-cobalt">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-[280px] font-mono text-[12.5px] leading-[1.62] text-cobalt/95">
                        {item.description}
                      </p>
                    </motion.div>

                    <div className="aspect-[4/3] w-full">
                      <ServicePreviewImage item={item} isActive={isActive} />
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
