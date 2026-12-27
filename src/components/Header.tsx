import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ROUTE_PATHS, type RouteKey } from '../utils/navigation';

interface HeaderProps {
  currentRoute: RouteKey;
  onNavigate: (route: Exclude<RouteKey, 'not-found'>) => void;
}

const NAV_LINKS: { route: Exclude<RouteKey, 'not-found'>; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'Services' },
  { route: 'gallery', label: 'Gallery' },
  { route: 'contact', label: 'Contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNav = (route: Exclude<RouteKey, 'not-found'>) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B4B7BE]/25 bg-[#0E0F12]">
      <div className="section-shell flex h-16 items-center justify-between gap-6">
        {/* Zone 1: Single-element wide display wordmark */}
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-[#FFFFFF] whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-[#FFFFFF] active:border-[#C1121F]"
        >
          {SITE_CONFIG.brand.name}
        </a>

        {/* Zone 2: Clean single-line route links (desktop 1024px+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#FFFFFF]"
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={ROUTE_PATHS[link.route]}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.route);
                }}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 text-[#FFFFFF] transition-colors hover:text-[#FFFFFF] active:text-[#FFFFFF] active:border-[#C1121F] focus-visible:text-[#FFFFFF] ${
                  active
                    ? 'border-[#C1121F]'
                    : 'border-transparent hover:border-[#C1121F]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) / accessible mobile & tablet menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ROUTE_PATHS.book}
            aria-current={currentRoute === 'book' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('book');
            }}
            className={`hidden lg:inline-flex min-h-[40px] items-center justify-center bg-[#C1121F] px-5 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] active:bg-[#9E0E19] whitespace-nowrap shrink-0 border-b-2 ${
              currentRoute === 'book' ? 'border-[#FFFFFF]' : 'border-transparent'
            }`}
          >
            Book a Service
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex min-w-[44px] min-h-[44px] items-center justify-center border border-[#6B7078] bg-[#0E0F12] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] active:border-[#C1121F]"
          >
            {menuOpen ? (
              <X className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer (solid #0E0F12 background) */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#B4B7BE]/25 bg-[#0E0F12] px-4 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#B4B7BE]/20">
            {NAV_LINKS.map((link) => {
              const active = currentRoute === link.route;
              return (
                <li key={link.route}>
                  <a
                    href={ROUTE_PATHS[link.route]}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.route);
                    }}
                    className="group flex min-h-[50px] items-center text-base font-medium text-[#FFFFFF] transition-colors hover:text-[#FFFFFF] active:text-[#FFFFFF]"
                  >
                    <span
                      className={`py-1 border-b-2 transition-colors ${
                        active
                          ? 'border-[#C1121F]'
                          : 'border-transparent group-hover:border-[#C1121F] group-active:border-[#C1121F]'
                      }`}
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
            <li className="pt-4">
              <a
                href={ROUTE_PATHS.book}
                aria-current={currentRoute === 'book' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('book');
                }}
                className="flex min-h-[48px] w-full items-center justify-center bg-[#C1121F] text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] active:bg-[#9E0E19]"
              >
                Book a Service
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
