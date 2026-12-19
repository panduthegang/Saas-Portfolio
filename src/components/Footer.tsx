import { ArrowUpRight } from './Icons';

interface FooterProps {
  onContactClick: () => void;
}

const SOCIAL_LINKS = [
  { label: 'Linkedin', href: 'https://www.linkedin.com' },
  { label: 'Twitter (X)', href: 'https://x.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
] as const;

const MAIN_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Blog', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
] as const;

const INNER_LINKS = [
  { label: 'Blog details', href: '#blog-details' },
  { label: 'Privacy policy', href: '#privacy-policy' },
  { label: 'Refund policy', href: '#refund-policy' },
  { label: 'Change log', href: '#change-log' },
] as const;

const UTILITY_LINKS = [
  { label: 'License', href: '#license' },
  { label: 'Style Guide', href: '#style-guide' },
  { label: 'Password', href: '#password' },
] as const;

export function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="bg-cobalt text-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-7 sm:pt-16 sm:pb-10 lg:px-9 lg:pt-[72px] lg:pb-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {/* Left Card: Wordmark + 2x2 Social Links */}
          <div className="flex flex-col justify-between rounded-[16px] border border-white/18 px-7 py-9 sm:px-10 sm:py-11 lg:min-h-[340px] lg:px-12 lg:py-12">
            <a
              href="#home"
              className="w-fit font-serif text-[clamp(3.3rem,5.4vw,5.15rem)] leading-[0.94] font-normal tracking-[-0.025em] text-white transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Harsh Rathod
            </a>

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

          {/* Right Card: 3 Navigation Columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-9 rounded-[16px] border border-white/18 px-7 py-9 sm:grid-cols-3 sm:gap-x-8 sm:px-10 sm:py-11 lg:min-h-[340px] lg:px-12 lg:py-12"
          >
            <div>
              <h2 className="font-serif text-[21px] leading-tight font-normal tracking-[-0.01em] text-white sm:text-[22px]">
                Main Page
              </h2>
              <ul className="mt-6 space-y-4">
                {MAIN_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.href === '#contact' ? (
                      <button
                        type="button"
                        onClick={onContactClick}
                        className="cursor-pointer whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-[21px] leading-tight font-normal tracking-[-0.01em] text-white sm:text-[22px]">
                Inner page
              </h2>
              <ul className="mt-6 space-y-4">
                {INNER_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-serif text-[21px] leading-tight font-normal tracking-[-0.01em] text-white sm:text-[22px]">
                Utility Page
              </h2>
              <ul className="mt-6 space-y-4">
                {UTILITY_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="whitespace-nowrap font-mono text-[12.5px] leading-none text-white/90 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {item.label}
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
