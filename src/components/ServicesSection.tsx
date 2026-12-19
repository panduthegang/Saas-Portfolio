import { useEffect, useRef, useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/services';

const STIPPLE_BG = '/assets/hero-stipple-bg.jpg';

function ServicePreviewImage({ item }: { item: ServiceItem }) {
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
      {/* Glare shimmer skeleton while loading */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="image-shimmer absolute inset-0 z-10 h-full w-full"
        />
      )}
      <img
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
        className={`h-full w-full object-cover object-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isLoaded
            ? 'scale-100 opacity-100 group-hover:scale-[1.02]'
            : 'scale-[1.02] opacity-0'
        }`}
      />
    </div>
  );
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>('brand-identity');

  useEffect(() => {
    SERVICES.forEach((service) => {
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = service.imageSrc;
    });
  }, []);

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

        {/* Right Column: Smoothly Animated 4-Item Stacked Accordion */}
        <div className="flex flex-col">
          {SERVICES.map((item, idx) => {
            const isActive = item.id === activeId;
            const panelId = `service-panel-${item.id}`;
            const triggerId = `service-trigger-${item.id}`;

            return (
              <article
                key={item.id}
                className={`group relative overflow-hidden rounded-[14px] border bg-paper transition-[border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  idx > 0 ? '-mt-px' : ''
                } ${
                  isActive
                    ? 'z-10 border-cobalt/80'
                    : 'z-0 border-gridline hover:z-[5] hover:border-cobalt/35'
                }`}
              >
                {/* Stippled halftone texture smoothly fades in when active */}
                <img
                  src={STIPPLE_BG}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] select-none motion-reduce:transition-none ${
                    isActive ? 'opacity-95' : 'opacity-0'
                  }`}
                />

                {/* Persistent trigger header row */}
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => setActiveId(item.id)}
                  className={`relative z-10 flex w-full cursor-pointer items-center justify-between gap-6 px-6 text-left transition-[padding,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cobalt sm:px-7 motion-reduce:transition-none ${
                    isActive
                      ? 'pt-6 pb-2 sm:pt-7 sm:pb-2'
                      : 'min-h-[72px] py-5 hover:bg-ice/45 sm:min-h-[82px] sm:py-6'
                  }`}
                >
                  <span className="shrink-0 font-mono text-[12px] tracking-[0.04em] text-cobalt tabular-nums">
                    {item.index}
                  </span>
                  <span
                    className={`font-serif text-[clamp(1.5rem,2.1vw,1.9rem)] leading-none font-normal tracking-[-0.015em] text-cobalt transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isActive
                        ? 'pointer-events-none -translate-x-2 opacity-0'
                        : 'translate-x-0 opacity-100'
                    }`}
                  >
                    {item.title}
                  </span>
                </button>

                {/* Collapsible smooth grid-row panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isActive}
                  aria-hidden={!isActive}
                  className="service-panel-grid relative z-10"
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid grid-cols-1 gap-6 px-6 pt-1 pb-6 transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid-cols-[1fr_minmax(220px,46%)] sm:items-end sm:gap-7 sm:px-7 sm:pt-2 sm:pb-7 lg:px-8 lg:pb-8 motion-reduce:transition-none ${
                        isActive ? 'translate-y-0' : 'translate-y-3'
                      }`}
                    >
                      <div className="flex flex-col justify-end pb-1">
                        <h3 className="font-serif text-[clamp(1.75rem,2.4vw,2.2rem)] leading-[1.08] font-normal tracking-[-0.02em] text-cobalt">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-[280px] font-mono text-[12.5px] leading-[1.62] text-cobalt/95">
                          {item.description}
                        </p>
                      </div>

                      <div className="aspect-[4/3] w-full">
                        <ServicePreviewImage item={item} />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
