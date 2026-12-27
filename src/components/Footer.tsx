import { SITE_CONFIG } from '../config/siteConfig';
import { ROUTE_PATHS, type RouteKey } from '../utils/navigation';

interface FooterProps {
  surface?: 'base' | 'alt';
  onNavigate: (route: Exclude<RouteKey, 'not-found'>) => void;
}

export function Footer({ surface = 'base', onNavigate }: FooterProps) {
  const bgClass = surface === 'base' ? 'bg-[#0E0F12]' : 'bg-[#15171B]';

  return (
    <footer className={`${bgClass} pb-20 lg:pb-0`}>
      <div className="section-shell py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-10 border-b border-[#B4B7BE]/25 pb-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href={ROUTE_PATHS.home}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
            >
              {SITE_CONFIG.brand.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#B4B7BE]">
              {SITE_CONFIG.brand.focusLine}. Static website with no trackers, cookies, or
              third-party analytics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 text-sm sm:gap-20">
            <div>
              <p className="font-semibold text-[#FFFFFF]">Pages</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={ROUTE_PATHS.home}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.services}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.gallery}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('gallery');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.contact}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-[#FFFFFF]">Studio</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={ROUTE_PATHS.book}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('book');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Book a Service
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.privacy}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('privacy');
                    }}
                    className="text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#C1121F]"
                  >
                    Privacy Notice
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#B4B7BE] sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.contact.copyrightYear} {SITE_CONFIG.brand.name}. All rights reserved.
          </p>
          <p>Placeholder contact details &amp; illustrative studio photos marked for editing.</p>
        </div>
      </div>
    </footer>
  );
}
