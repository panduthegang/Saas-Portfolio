import { useRef } from 'react';
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { ABOUT_STATEMENT, ABOUT_VALUES } from '../data/about';

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WORDS = ABOUT_STATEMENT.split(/\s+/);

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ word, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <motion.span style={{ opacity }} className="will-change-[opacity]">
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const total = WORDS.length;
  // Slightly overlapping windows keep adjacent words gliding like ink across a page
  const windowSpan = Math.min(0.14, 1.8 / total);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] scroll-mt-[84px] px-4 py-12 sm:px-7 sm:py-16 lg:scroll-mt-[94px] lg:px-9 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(250px,35%)_1fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 lg:gap-y-0 xl:gap-x-16">
        {/* Left Column Header: Hatch Kicker + 3 Values */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.44, ease: EASE_SILK }}
          className="lg:col-start-1 lg:row-start-1 lg:pt-2"
        >
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="about-heading"
              className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              ABOUT
            </h2>
          </div>

          <ul className="mt-6 space-y-2.5 font-mono text-[12.5px] leading-[1.55] tracking-[0.005em] text-cobalt sm:mt-7 sm:text-[13px]">
            {ABOUT_VALUES.map((value) => (
              <li key={value} className="flex items-baseline gap-2.5">
                <span aria-hidden="true" className="text-cobalt/75">
                  •
                </span>
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: Scroll-Scrubbed Word-by-Word Ink Reveal Statement */}
        <p
          ref={statementRef}
          className="font-serif text-[clamp(1.85rem,3vw,2.9rem)] leading-[1.2] font-normal tracking-[-0.02em] text-cobalt lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          {prefersReducedMotion
            ? ABOUT_STATEMENT
            : WORDS.map((word, idx) => {
                const start = (idx / total) * (1 - windowSpan);
                const end = Math.min(1, start + windowSpan);
                return (
                  <span key={`${word}-${idx}`}>
                    <ScrollWord
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                    {idx < total - 1 ? ' ' : ''}
                  </span>
                );
              })}
        </p>

        {/* CTA: Below statement on mobile, beneath values on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.44, delay: 0.08, ease: EASE_SILK }}
          className="lg:col-start-1 lg:row-start-2 lg:mt-9"
        >
          <Link
            to="/about"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-cobalt/80 bg-transparent px-6 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.07em] whitespace-nowrap text-cobalt transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:min-h-[44px] sm:w-fit"
          >
            MORE ABOUT
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
