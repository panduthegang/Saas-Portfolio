import { useState } from 'react';
import { motion } from 'framer-motion';
import { CASE_STUDY_PROJECTS, type CaseStudyProject } from '../data/projects';
import { ArrowUpRight } from './Icons';

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectCardProps {
  project: CaseStudyProject;
  index: number;
}

function CaseStudyCard({ project, index }: ProjectCardProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.48, delay: index * 0.05, ease: EASE_SILK }}
      style={{ backgroundColor: project.surfaceBg }}
      className="group overflow-hidden rounded-[18px] p-6 text-white sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 gap-7 md:grid-cols-[1fr_minmax(250px,33%)] md:items-stretch md:gap-8 lg:grid-cols-[1fr_minmax(290px,31%)] lg:gap-12">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between gap-7">
          <div>
            <p className="font-mono text-[11.5px] leading-[1.5] tracking-[0.03em] text-white/85">
              {project.meta}
            </p>

            <h3 className="mt-4 max-w-[22ch] font-serif text-[clamp(2rem,3vw,2.9rem)] leading-[1.09] font-normal tracking-[-0.02em] text-white text-balance">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {project.title}
              </a>
            </h3>

            <p className="mt-5 max-w-[52ch] font-mono text-[12.5px] leading-[1.7] text-white/88 sm:text-[13px]">
              {project.summary}
            </p>
          </div>

          <div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} live project`}
              className={`inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.07em] whitespace-nowrap text-white underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${project.accentHoverText}`}
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right Showcase Image Column */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live site`}
          style={{ backgroundColor: project.skeletonBg }}
          className="relative block aspect-[3/4] w-full overflow-hidden rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:aspect-[4/4.6] lg:aspect-[4/4.8]"
        >
          {!loaded && (
            <div
              aria-hidden="true"
              className="image-shimmer pointer-events-none absolute inset-0"
            />
          )}
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover object-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </a>
      </div>
    </motion.article>
  );
}

export function CaseStudiesSection() {
  return (
    <section
      id="case-study"
      aria-labelledby="case-studies-heading"
      className="mx-auto max-w-[1440px] scroll-mt-[84px] px-4 py-12 sm:px-7 sm:py-16 lg:scroll-mt-[94px] lg:px-9 lg:py-24"
    >
      {/* Header Row matching editorial grid rhythm */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.44, ease: EASE_SILK }}
        className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(220px,42%)_1fr] md:items-start lg:gap-10"
      >
        <div className="flex items-center gap-3.5 md:pt-1">
          <span
            aria-hidden="true"
            className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
          />
          <h2
            id="case-studies-heading"
            className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
          >
            CASE STUDIES
          </h2>
        </div>

        <p className="max-w-[56ch] font-mono text-[12.5px] leading-[1.68] text-cobalt sm:text-[13px]">
          I approach each project from problem to shipped product—pairing clear
          engineering with thoughtful interface craft so every tool performs
          reliably and earns trust.
        </p>
      </motion.div>

      {/* Stacked Colored Project Cards */}
      <div className="mt-10 flex flex-col gap-6 sm:mt-12 sm:gap-7 lg:mt-14 lg:gap-8">
        {CASE_STUDY_PROJECTS.map((project, index) => (
          <CaseStudyCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
