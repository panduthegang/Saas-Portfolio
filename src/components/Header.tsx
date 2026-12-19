import { Fragment, useState } from 'react';
import { CloseIcon, MenuIcon, NavStar } from './Icons';

interface HeaderProps {
  onContactClick: () => void;
}

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CASE STUDY', href: '#case-study' },
  { label: 'BLOGS', href: '#blogs' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export function Header({ onContactClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#contact') {
      onContactClick();
    }
  };

  return (
    <header className="bg-header-stripe sticky top-0 z-40 border-b border-cobalt/8">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[74px] lg:px-10">
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap font-serif text-[26px] leading-none tracking-[-0.02em] text-cobalt transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt lg:text-[28px]"
        >
          Harsh Rathod
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 md:flex lg:gap-5"
        >
          {NAV_ITEMS.map((item, idx) => (
            <Fragment key={item.label}>
              {idx > 0 && (
                <NavStar className="h-[7px] w-[7px] shrink-0 text-cobalt/85" />
              )}
              {item.href === '#contact' ? (
                <button
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="shrink-0 cursor-pointer whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  href={item.href}
                  className="shrink-0 whitespace-nowrap font-mono text-[11.5px] font-medium tracking-[0.06em] text-cobalt underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  {item.label}
                </a>
              )}
            </Fragment>
          ))}
        </nav>

        <a
          href="mailto:harshsrathod959@gmail.com"
          onClick={(e) => {
            e.preventDefault();
            onContactClick();
          }}
          className="hidden shrink-0 whitespace-nowrap font-mono text-[12px] tracking-[0.02em] text-cobalt underline-offset-4 transition-opacity duration-200 hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt md:inline-block"
        >
          harshsrathod959@gmail.com
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-cobalt transition-colors duration-200 hover:bg-cobalt/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt md:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-cobalt/10 bg-ice px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.href === '#contact' ? (
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center font-mono text-[12px] font-medium tracking-[0.06em] text-cobalt transition-opacity hover:opacity-75"
                  >
                    {item.label}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] w-full items-center font-mono text-[12px] font-medium tracking-[0.06em] text-cobalt transition-opacity hover:opacity-75"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-cobalt/10 pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="flex min-h-[44px] w-full cursor-pointer items-center font-mono text-[12px] tracking-[0.02em] text-cobalt/90 hover:underline"
            >
              harshsrathod959@gmail.com
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
