import { motion } from 'framer-motion';
import { STATISTICS } from '../data/statistics';

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StatisticsSection() {
  return (
    <section
      id="statistics"
      aria-labelledby="statistics-heading"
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
              id="statistics-heading"
              className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              STATISTICS
            </h2>
          </div>

          <p className="mt-6 max-w-[330px] font-mono text-[13px] leading-[1.68] tracking-[0.005em] text-cobalt">
            I measure each project not just by numbers, but by the impact it
            creates, the products it strengthens, and the experiences it shapes.
          </p>
        </div>

        {/* Right Column: 5-Bar Graduated Cobalt Stack */}
        <dl className="flex flex-col">
          {STATISTICS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.44,
                delay: idx * 0.06,
                ease: EASE_SILK,
              }}
              className={`flex min-h-[76px] items-center justify-between gap-4 rounded-[14px] px-6 py-4 sm:min-h-[88px] sm:gap-6 sm:px-8 sm:py-5 lg:min-h-[96px] lg:px-9 ${stat.surfaceClass}`}
            >
              <dd
                className={`shrink-0 font-serif text-[clamp(2.15rem,3.3vw,3.15rem)] leading-none font-normal tracking-[-0.025em] tabular-nums ${stat.valueColorClass}`}
              >
                {stat.value}
              </dd>
              <dt
                className={`text-right font-mono text-[12px] font-medium tracking-[0.015em] sm:text-[13px] lg:text-[13.5px] ${stat.labelColorClass}`}
              >
                {stat.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
