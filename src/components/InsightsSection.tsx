import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { HACKATHON_INSIGHTS, type HackathonInsight } from '../data/insights';
import { ArrowUpRight, CloseIcon } from './Icons';

function CertificateImage({
  item,
  className,
}: {
  item: HackathonInsight;
  className?: string;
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
      <div className="flex h-full w-full flex-col items-center justify-center bg-ice px-6 text-center text-cobalt">
        <p className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-cobalt/75">
          {item.award}
        </p>
        <p className="mt-2 font-serif text-[22px] leading-snug">{item.title}</p>
        <p className="mt-2 font-mono text-[11px] text-cobalt/70">{item.organizer}</p>
      </div>
    );
  }

  return (
    <>
      {!isLoaded && (
        <span
          aria-hidden="true"
          className="image-shimmer absolute inset-0 z-10 h-full w-full rounded-[6px]"
        />
      )}
      <img
        ref={imgRef}
        src={item.imageSrc}
        alt={item.imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setIsLoaded(true);
          setHasError(true);
        }}
        className={`${className ?? ''} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

export function InsightsSection() {
  const [activeCertificate, setActiveCertificate] =
    useState<HackathonInsight | null>(null);

  useEffect(() => {
    if (!activeCertificate) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCertificate]);

  return (
    <section
      id="blogs"
      aria-labelledby="insights-heading"
      className="mx-auto max-w-[1440px] scroll-mt-[84px] px-4 pb-10 sm:px-7 sm:pb-12 lg:scroll-mt-[94px] lg:px-9 lg:pb-16"
    >
      <div className="rounded-[16px] border border-gridline bg-white px-6 py-10 sm:px-10 sm:py-14 lg:px-[72px] lg:py-[68px]">
        {/* Section Header: Hatch Kicker + Editorial Intro */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start md:gap-8 lg:gap-10">
          <div className="flex items-center gap-3.5 pt-1">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="insights-heading"
              className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              INSIGHTS &amp; WINS
            </h2>
          </div>

          <p className="max-w-[440px] font-mono text-[12.5px] leading-[1.68] tracking-[0.005em] text-cobalt md:max-w-[460px]">
            Milestones from national hackathons—sharing the certificates and
            build stories behind turning ambitious ideas into winning products
            under pressure.
          </p>
        </div>

        {/* Two-Column Hackathon Certificates & Posts Grid */}
        <div className="mt-10 grid grid-cols-1 gap-9 sm:mt-12 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-7">
          {HACKATHON_INSIGHTS.map((item) => (
            <article key={item.id} className="flex h-full flex-col">
              <button
                type="button"
                onClick={() => setActiveCertificate(item)}
                aria-label={`Inspect full certificate: ${item.title}`}
                className="group relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-[14px] border border-gridline bg-[#f4f6fb] p-3 text-left transition-colors duration-200 hover:border-cobalt/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:p-4"
              >
                <CertificateImage
                  item={item}
                  className="max-h-full max-w-full rounded-[6px] object-contain shadow-[0_2px_10px_rgba(0,75,184,0.08)] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] tracking-[0.02em] text-cobalt/75">
                <span className="font-medium text-cobalt">{item.award}</span>
                <span aria-hidden="true">·</span>
                <span>{item.context}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.date}</span>
              </p>

              <h3 className="mt-2.5 mb-5 max-w-[34ch] font-serif text-[clamp(1.6rem,2.15vw,2.05rem)] leading-[1.14] font-normal tracking-[-0.015em] text-cobalt text-balance">
                <a
                  href={item.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-opacity duration-200 hover:opacity-75 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  {item.title}
                </a>
              </h3>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-gridline pt-1.5">
                <a
                  href={item.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.04em] whitespace-nowrap text-cobalt underline-offset-4 transition-opacity duration-200 hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt sm:text-[11.5px] sm:tracking-[0.06em]"
                >
                  <span>READ ON LINKEDIN</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(item)}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center font-mono text-[11px] tracking-[0.04em] whitespace-nowrap text-cobalt/75 underline-offset-4 transition-colors duration-200 hover:text-cobalt hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt sm:text-[11.5px] sm:tracking-[0.05em]"
                >
                  VIEW CERTIFICATE
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            key="certificate-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              key={activeCertificate.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[16px] border border-gridline bg-paper shadow-2xl will-change-transform"
            >
              <div className="flex items-center justify-between gap-3 border-b border-gridline px-4 py-3 sm:items-start sm:gap-4 sm:px-7 sm:py-4">
                <div className="min-w-0">
                  <p className="hidden flex-wrap items-center gap-x-2 font-mono text-[11px] tracking-[0.04em] text-cobalt/75 sm:flex">
                    <span className="font-medium text-cobalt">
                      {activeCertificate.award}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCertificate.organizer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeCertificate.date}</span>
                  </p>
                  <h3
                    id="certificate-lightbox-title"
                    className="truncate font-serif text-[22px] leading-tight font-normal text-cobalt sm:mt-1 sm:whitespace-normal sm:text-[26px]"
                  >
                    <span className="sm:hidden">{activeCertificate.shortTitle}</span>
                    <span className="hidden sm:inline">{activeCertificate.title}</span>
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gridline bg-white text-cobalt transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#eef2f9] p-3 sm:p-6">
                <CertificateImage
                  item={activeCertificate}
                  className="max-h-[68vh] w-auto max-w-full rounded-[8px] object-contain shadow-sm"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-gridline bg-paper px-4 py-2.5 sm:px-7 sm:py-3.5">
                <span className="truncate font-mono text-[11px] text-cobalt/75 sm:hidden tabular-nums">
                  {activeCertificate.award} · {activeCertificate.date}
                </span>
                <span className="hidden font-mono text-[11.5px] text-cobalt/75 sm:inline">
                  {activeCertificate.context}
                </span>
                <a
                  href={activeCertificate.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-cobalt underline-offset-4 transition-opacity duration-200 hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  <span>READ ON LINKEDIN</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
