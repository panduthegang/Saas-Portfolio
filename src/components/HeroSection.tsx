import { useEffect, useState } from 'react';
import promptVaultImg from '../assets/images/prompt_vault_showcase_1797750671178.jpg';
import { formatMumbaiTime } from '../utils/time';
import { ArrowUpRight, GridCusp } from './Icons';

const CAPABILITIES = [
  'UI/UX Design',
  'Backend Systems',
  'Software Dev',
  'Web & APIs',
] as const;

const STIPPLE_BG = '/assets/hero-stipple-bg.jpg';
const PORTRAIT_IMG = '/assets/harsh-portrait.jpg';
const PROMPT_VAULT_URL = 'https://www.prompt-vault.in/';

const DESKTOP_CUSPS = [
  'left-[16.6667%]',
  'left-[33.3333%]',
  'left-[50%]',
  'left-[66.6667%]',
  'left-[83.3333%]',
] as const;

export function HeroSection() {
  const [mumbaiTime, setMumbaiTime] = useState<string>(() => formatMumbaiTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMumbaiTime(formatMumbaiTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="mx-auto max-w-[1440px] px-4 pt-5 pb-10 sm:px-7 sm:pt-7 lg:px-9 lg:pt-8 lg:pb-12"
    >
      <div className="relative">
        {/* Top Row: 3 equal Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Left Card: Headline + Contact Me */}
          <article className="relative order-2 flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[16px] border border-gridline bg-paper lg:order-1 lg:min-h-[430px] xl:min-h-[465px]">
            <img
              src={STIPPLE_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-95 select-none"
            />
            <div className="relative z-10 flex h-full flex-col justify-center px-7 py-8 sm:px-10 sm:py-10 lg:px-11 xl:px-12">
              <h1 className="font-serif text-[clamp(2.15rem,3.3vw,3.4rem)] leading-[1.05] font-normal tracking-[-0.02em] text-cobalt">
                Shaping identities for
                <br className="hidden sm:inline" /> those ready to rise
                <br className="hidden sm:inline" /> above the noise.
              </h1>
              <div className="mt-7 lg:mt-9">
                <a
                  href="mailto:harshsrathod959@gmail.com"
                  className="inline-flex min-h-[44px] w-fit items-center justify-center rounded-full border border-cobalt/80 bg-paper/40 px-6 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.07em] whitespace-nowrap text-cobalt backdrop-blur-[1px] transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                >
                  CONTACT ME
                </a>
              </div>
            </div>
          </article>

          {/* Center Card: Solid Cobalt Portrait & Name */}
          <article className="order-1 rounded-[16px] border border-gridline bg-paper p-[7px] lg:order-2 lg:min-h-[430px] xl:min-h-[465px]">
            <div className="flex h-full flex-col items-center justify-center rounded-[12px] bg-cobalt px-6 py-8 sm:py-11 lg:py-10">
              <div className="aspect-square w-[176px] overflow-hidden rounded-[14px] bg-[#f5f3ee] sm:w-[216px] lg:w-[210px] xl:w-[238px]">
                <img
                  src={PORTRAIT_IMG}
                  alt="Side-profile duotone portrait of Harsh Rathod wearing glasses"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-6 text-center font-serif text-[clamp(2.7rem,4.3vw,4.15rem)] leading-[0.98] font-normal tracking-[-0.025em] text-white sm:mt-7">
                Harsh Rathod
              </p>
            </div>
          </article>

          {/* Right Card: Featured Case Study */}
          <article className="relative order-3 flex min-h-[280px] overflow-hidden rounded-[16px] border border-gridline bg-paper lg:min-h-[430px] xl:min-h-[465px]">
            <img
              src={STIPPLE_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover opacity-95 select-none"
            />
            <div className="relative z-10 flex w-full flex-col justify-between gap-7 p-7 sm:flex-row sm:items-center sm:p-8 lg:gap-4 lg:p-7 xl:p-9">
              <div className="flex flex-col justify-between gap-6 sm:h-[188px] sm:w-[54%] lg:h-[180px] xl:h-[205px]">
                <h2 className="font-serif text-[clamp(1.2rem,1.42vw,1.55rem)] leading-[1.14] font-normal tracking-[-0.015em] text-cobalt">
                  Prompt Vault: Prompts,
                  <br className="hidden lg:inline" /> Skills &amp; Links
                </h2>
                <a
                  href={PROMPT_VAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-cobalt transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  <span>SEE PROJECT</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <a
                href={PROMPT_VAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Prompt Vault live site"
                className="group w-full shrink-0 overflow-hidden rounded-[14px] bg-[#072A19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:w-[44%]"
              >
                <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[14px]">
                  <img
                    src={promptVaultImg}
                    alt="Layered dark archival index cards inside a forest emerald tray with lime-yellow Prompts, emerald Links, and Knowledge divider tabs"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </a>
            </div>
          </article>
        </div>

        {/* Tiny 4-point cobalt diamond cusps along the seam between rows (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative hidden h-0 lg:block"
        >
          {DESKTOP_CUSPS.map((leftClass) => (
            <span
              key={leftClass}
              className={`absolute top-0 z-20 -translate-x-1/2 -translate-y-1/2 text-[#6b9ce8] ${leftClass}`}
            >
              <GridCusp className="h-[11px] w-[11px]" />
            </span>
          ))}
        </div>

        {/* Bottom Row: 6-column editorial info strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6">
          {/* Col 1: Capabilities list */}
          <div className="flex min-h-[168px] flex-col justify-center rounded-[16px] border border-gridline bg-paper px-7 py-7 lg:min-h-[220px] lg:px-5 xl:min-h-[238px] xl:px-6">
            <ul className="space-y-1.5 font-mono text-[12.5px] leading-[1.6] tracking-[0.01em] text-cobalt">
              {CAPABILITIES.map((skill) => (
                <li key={skill} className="whitespace-nowrap">
                  <span aria-hidden="true" className="mr-2 text-cobalt/70">
                    –
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Intentional quiet spacer on desktop */}
          <div
            aria-hidden="true"
            className="hidden rounded-[16px] border border-gridline bg-paper lg:block lg:min-h-[220px] xl:min-h-[238px]"
          />

          {/* Col 3: Location (desktop separate stippled tile) */}
          <div className="relative hidden overflow-hidden rounded-[16px] border border-gridline bg-paper lg:flex lg:min-h-[220px] lg:items-end lg:justify-end lg:px-4 lg:py-6 xl:min-h-[238px] xl:px-5">
            <img
              src={STIPPLE_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-95 select-none"
            />
            <span className="relative z-10 whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt">
              MUMBAI, IN
            </span>
          </div>

          {/* Col 4: Live Mumbai time (desktop separate stippled tile) */}
          <div className="relative hidden overflow-hidden rounded-[16px] border border-gridline bg-paper lg:flex lg:min-h-[220px] lg:items-end lg:justify-start lg:px-4 lg:py-6 xl:min-h-[238px] xl:px-5">
            <img
              src={STIPPLE_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-top opacity-95 select-none"
            />
            <span className="relative z-10 whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt tabular-nums">
              {mumbaiTime}
            </span>
          </div>

          {/* Mobile & Tablet combined Location + Time + Availability card */}
          <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-[16px] border border-gridline bg-paper px-7 py-7 lg:hidden">
            <img
              src={STIPPLE_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90 select-none"
            />
            <div className="relative z-10 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="availability-halo inline-block h-1.5 w-1.5 rounded-full bg-signal"
              />
              <span className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-signal">
                AVAILABLE NOW
              </span>
            </div>
            <div className="relative z-10 flex items-center gap-4 font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt">
              <span>MUMBAI, IN</span>
              <span aria-hidden="true" className="text-cobalt/35">
                ·
              </span>
              <span className="tabular-nums">{mumbaiTime}</span>
            </div>
          </div>

          {/* Col 5: Intentional quiet spacer on desktop */}
          <div
            aria-hidden="true"
            className="hidden rounded-[16px] border border-gridline bg-paper lg:block lg:min-h-[220px] xl:min-h-[238px]"
          />

          {/* Col 6: Availability on desktop */}
          <div className="hidden rounded-[16px] border border-gridline bg-paper lg:flex lg:min-h-[220px] lg:items-end lg:justify-center lg:px-4 lg:py-6 xl:min-h-[238px] xl:px-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="availability-halo inline-block h-[6px] w-[6px] rounded-full bg-signal"
              />
              <span className="whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-signal">
                AVAILABLE NOW
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
