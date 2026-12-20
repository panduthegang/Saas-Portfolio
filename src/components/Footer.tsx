import { Link } from 'react-router-dom';
import { ArrowUpRight } from './Icons';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/harsh-rathod-2591b0292/',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/panduthegang',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/harsh_rathod_303/',
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com/harshsrathod959',
  },
] as const;

const MAIN_LINKS = [
  { label: 'Home', to: '/', external: false },
  { label: 'About', to: '/about', external: false },
  { label: 'Services', to: '/#services', external: false },
  { label: 'Case Study', to: '/#case-study', external: false },
  { label: 'Insights & Wins', to: '/#blogs', external: false },
  { label: 'Contact', to: 'mailto:harshsrathod959@gmail.com', external: true },
] as const;

const HIGHLIGHT_LINKS = [
  {
    label: 'Code The Cloud (1st)',
    href: 'https://lnkd.in/p/d3uDCFrU',
    external: true,
  },
  {
    label: 'SuPrathon 2K25 (2nd)',
    href: 'https://lnkd.in/p/dddPCZ43',
    external: true,
  },
  {
    label: 'harshsrathod959@gmail.com',
    href: 'mailto:harshsrathod959@gmail.com',
    external: false,
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-cobalt text-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-7 sm:pt-16 sm:pb-10 lg:px-9 lg:pt-[72px] lg:pb-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {/* Left Card: Wordmark + 2x2 Verified Social Links */}
          <div className="flex flex-col justify-between rounded-[16px] border border-white/18 px-7 py-9 sm:px-10 sm:py-11 lg:min-h-[340px] lg:px-12 lg:py-12">
            <Link
              to="/"
              className="w-fit font-serif text-[clamp(3.3rem,5.4vw,5.15rem)] leading-[0.94] font-normal tracking-[-0.025em] text-white transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Harsh Rathod
            </Link>

            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:gap-x-10">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-dashed border-white/65 pb-2.5 font-mono text-[13px] tracking-[0.01em] text-white/95 transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span className="whitespace-nowrap">{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Card: 2 Real Navigation Columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-1 gap-x-8 gap-y-9 rounded-[16px] border border-white/18 px-7 py-9 sm:grid-cols-2 sm:gap-x-10 sm:px-10 sm:py-11 lg:min-h-[340px] lg:px-12 lg:py-12"
          >
            <div>
              <h2 className="font-serif text-[21px] leading-tight font-normal tracking-[-0.01em] text-white sm:text-[22px]">
                Main Page
              </h2>
              <ul className="mt-6 space-y-4">
                {MAIN_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.to}
                        className="whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        className="whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-[21px] leading-tight font-normal tracking-[-0.01em] text-white sm:text-[22px]">
                Highlights
              </h2>
              <ul className="mt-6 space-y-4">
                {HIGHLIGHT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(item.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group inline-flex items-center gap-1.5 font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span
                        className={
                          item.external
                            ? 'whitespace-nowrap'
                            : 'break-all sm:whitespace-nowrap'
                        }
                      >
                        {item.label}
                      </span>
                      {item.external && (
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="mt-9 flex flex-col items-center justify-between gap-3 text-center font-mono text-[11.5px] tracking-[0.01em] text-white/90 sm:mt-11 sm:flex-row sm:gap-6 sm:text-left sm:text-[12px] lg:mt-12">
          <p className="whitespace-nowrap">Designed by: Harsh Rathod</p>
          <p>Copyright © 2026 Harsh Rathod. All rights reserved.</p>
          <p className="whitespace-nowrap">Built with: React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}
