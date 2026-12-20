import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../components/Icons';
import {
  ABOUT_STATEMENT,
  ABOUT_VALUES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  KEY_PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/about';
import { HACKATHON_INSIGHTS } from '../data/insights';

const STIPPLE_BG = '/assets/hero-stipple-bg.jpg';
const PORTRAIT_IMG = '/assets/harsh-portrait.jpg';
const RESUME_URL = '/assets/Harsh-Rathod-Resume.pdf';
const CONTACT_EMAIL = 'harshsrathod959@gmail.com';
const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-16 sm:px-7 sm:pt-8 sm:pb-20 lg:px-9 lg:pt-10 lg:pb-24">
      {/* Back navigation */}
      <Link
        to="/"
        className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-cobalt underline-offset-4 transition-opacity duration-200 hover:opacity-75 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
      >
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        >
          ←
        </span>
        <span>BACK TO HOME</span>
      </Link>

      {/* Top Editorial Intro Banner */}
      <motion.section
        aria-labelledby="about-page-heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EASE_SILK }}
        className="relative mt-4 overflow-hidden rounded-[16px] border border-gridline bg-paper p-6 sm:p-10 lg:p-12"
      >
        <img
          src={STIPPLE_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90 select-none"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(220px,280px)_1fr] lg:items-center lg:gap-12">
          <div className="mx-auto w-fit rounded-[14px] bg-cobalt p-4 sm:p-5 lg:mx-0">
            <div className="aspect-square w-[164px] overflow-hidden rounded-[10px] bg-[#f5f3ee] sm:w-[196px]">
              <img
                src={PORTRAIT_IMG}
                alt="Portrait of Harsh Rathod"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-3.5 text-center font-serif text-[26px] leading-none text-white">
              Harsh Rathod
            </p>
            <p className="mt-1.5 text-center font-mono text-[10.5px] tracking-[0.06em] text-white/85">
              MUMBAI, IN
            </p>
          </div>

          <div className="max-w-[68ch]">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
              />
              <span className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt">
                ABOUT ME
              </span>
            </div>

            <h1
              id="about-page-heading"
              className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] font-normal tracking-[-0.025em] text-cobalt text-balance"
            >
              Software Developer &amp; UI/UX Designer building end-to-end
              products.
            </h1>

            <p className="mt-5 font-mono text-[13px] leading-[1.72] text-cobalt/90">
              {ABOUT_STATEMENT}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-cobalt bg-cobalt px-6 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.07em] whitespace-nowrap text-white transition-colors duration-200 hover:bg-cobalt-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:min-h-[44px] sm:w-auto"
              >
                <span>VIEW RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-cobalt/80 bg-paper/60 px-6 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.07em] whitespace-nowrap text-cobalt transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:min-h-[44px] sm:w-auto"
              >
                CONTACT ME
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        aria-labelledby="experience-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.46, ease: EASE_SILK }}
        className="mt-14 grid grid-cols-1 gap-8 border-t border-gridline pt-12 lg:mt-20 lg:grid-cols-[minmax(240px,34%)_1fr] lg:gap-12 lg:pt-16"
      >
        <div>
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="experience-heading"
              className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              EXPERIENCE
            </h2>
          </div>

          <ul className="mt-6 space-y-2 font-mono text-[12.5px] leading-[1.6] text-cobalt/85">
            {ABOUT_VALUES.map((item) => (
              <li key={item} className="flex items-baseline gap-2.5">
                <span aria-hidden="true" className="text-cobalt/60">
                  –
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="rounded-[16px] border border-gridline bg-white p-6 sm:p-8 lg:p-9"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-serif text-[28px] leading-tight font-normal tracking-[-0.015em] text-cobalt sm:text-[32px]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-[12.5px] font-medium text-cobalt/90">
                    {exp.company}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-[11.5px] tracking-[0.02em] text-cobalt/75 tabular-nums sm:text-right">
                  {exp.period}
                  <span className="hidden sm:inline"> · </span>
                  <span className="block sm:inline">{exp.location}</span>
                </p>
              </div>

              <ul className="mt-6 space-y-3 border-t border-gridline pt-5 font-mono text-[12.5px] leading-[1.68] text-cobalt/90 sm:text-[13px]">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="shrink-0 text-cobalt/60">
                      –
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Technical Skills */}
      <motion.section
        aria-labelledby="skills-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.46, ease: EASE_SILK }}
        className="mt-14 grid grid-cols-1 gap-8 border-t border-gridline pt-12 lg:mt-20 lg:grid-cols-[minmax(240px,34%)_1fr] lg:gap-12 lg:pt-16"
      >
        <div>
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="skills-heading"
              className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              TECHNICAL STACK
            </h2>
          </div>
          <p className="mt-5 max-w-[300px] font-mono text-[12.5px] leading-[1.65] text-cobalt/85">
            Tools, languages, and frameworks I use to design interfaces and ship
            production software.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {TECHNICAL_SKILLS.map((group) => (
            <article
              key={group.category}
              className="rounded-[16px] border border-gridline bg-white p-6 sm:p-7"
            >
              <h3 className="font-serif text-[24px] leading-tight font-normal tracking-[-0.015em] text-cobalt">
                {group.category}
              </h3>
              <p className="mt-4 font-mono text-[12.5px] leading-[1.85] text-cobalt/90">
                {group.items.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Key Projects */}
      <motion.section
        aria-labelledby="projects-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.46, ease: EASE_SILK }}
        className="mt-14 border-t border-gridline pt-12 lg:mt-20 lg:pt-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0 sm:w-[84px]"
            />
            <h2
              id="projects-heading"
              className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              KEY PROJECTS
            </h2>
          </div>

          <a
            href="https://github.com/panduthegang"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] w-fit items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-cobalt underline-offset-4 transition-opacity hover:underline hover:opacity-80"
          >
            <span>MORE ON GITHUB</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {KEY_PROJECTS.map((project, idx) => (
            <article
              key={project.name}
              className="flex h-full flex-col rounded-[16px] border border-gridline bg-white p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] tracking-[0.05em] text-cobalt/70 tabular-nums">
                  0{idx + 1}
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} live site`}
                  className="group inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.04em] whitespace-nowrap text-cobalt underline-offset-4 transition-opacity hover:underline hover:opacity-80"
                >
                  <span>LIVE</span>
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <h3 className="mt-3 font-serif text-[28px] leading-tight font-normal tracking-[-0.015em] text-cobalt">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {project.name}
                </a>
              </h3>
              <p className="mt-1 font-mono text-[11.5px] text-cobalt/80">
                {project.subtitle}
              </p>
              <p className="mt-4 pb-5 font-mono text-[12.5px] leading-[1.68] text-cobalt/90">
                {project.summary}
              </p>
              <p className="mt-auto border-t border-gridline pt-4 font-mono text-[11px] leading-[1.6] text-cobalt/75">
                {project.stack}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Education, Achievements & Certifications */}
      <motion.section
        aria-labelledby="education-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.46, ease: EASE_SILK }}
        className="mt-14 grid grid-cols-1 gap-6 border-t border-gridline pt-12 lg:mt-20 lg:grid-cols-2 lg:gap-7 lg:pt-16"
      >
        <article className="flex flex-col rounded-[16px] border border-gridline bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0"
            />
            <h2
              id="education-heading"
              className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt"
            >
              EDUCATION
            </h2>
          </div>

          <h3 className="mt-6 font-serif text-[27px] leading-tight font-normal tracking-[-0.015em] text-cobalt sm:text-[30px]">
            {EDUCATION.institution}
          </h3>
          <p className="mt-2 font-mono text-[12.5px] leading-[1.6] text-cobalt/90">
            {EDUCATION.degree}
          </p>
          <p className="mt-2 font-mono text-[11.5px] tracking-[0.02em] text-cobalt/75 tabular-nums">
            {EDUCATION.period} · {EDUCATION.location} · CGPA {EDUCATION.cgpa}
          </p>
          <p className="mt-5 border-t border-gridline pt-4 font-mono text-[12px] leading-[1.7] text-cobalt/85">
            Coursework: {EDUCATION.coursework.join(' · ')}
          </p>

          <div className="mt-8 border-t border-gridline pt-6">
            <h3 className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt">
              ACHIEVEMENTS
            </h3>
            <ul className="mt-4 space-y-3 font-mono text-[12.5px] leading-[1.6] text-cobalt/90">
              {HACKATHON_INSIGHTS.map((win) => (
                <li
                  key={win.id}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span>
                    <strong className="font-medium text-cobalt">
                      {win.award}
                    </strong>{' '}
                    · {win.shortTitle} ({win.date})
                  </span>
                  <a
                    href={win.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${win.shortTitle} post on LinkedIn`}
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-cobalt underline-offset-4 hover:underline"
                  >
                    <span>Post</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="flex flex-col rounded-[16px] border border-gridline bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="bg-kicker-hatch inline-block h-[6px] w-[72px] shrink-0"
            />
            <h2 className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt">
              CERTIFICATIONS
            </h2>
          </div>

          <ul className="mt-6 divide-y divide-gridline">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.title}
                className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="font-serif text-[21px] leading-snug text-cobalt sm:text-[23px]">
                  {cert.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] tracking-[0.04em] text-cobalt/70">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </motion.section>
    </div>
  );
}
