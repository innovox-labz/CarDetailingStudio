export type RouteKey =
  | 'home'
  | 'services'
  | 'gallery'
  | 'contact'
  | 'book'
  | 'privacy'
  | 'not-found';

export const ROUTE_PATHS: Record<Exclude<RouteKey, 'not-found'>, string> = {
  home: '/',
  services: '/services',
  gallery: '/gallery',
  contact: '/contact',
  book: '/book',
  privacy: '/privacy',
};

export function resolveRoute(pathname: string): RouteKey {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/' || normalized === '/index.html') return 'home';
  if (normalized === '/services') return 'services';
  if (normalized === '/gallery') return 'gallery';
  if (normalized === '/contact') return 'contact';
  if (normalized === '/book') return 'book';
  if (normalized === '/privacy') return 'privacy';
  return 'not-found';
}

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<RouteKey, RouteMeta> = {
  home: {
    title: 'Auto Alchemy — PPF, Ceramic & Graphene Detailing Studio',
    description:
      'Precision paint protection film (PPF), ceramic coating, and graphene detailing for luxury and muscle cars. Compare treatments and book via WhatsApp.',
  },
  services: {
    title: 'Services & Protection Comparison — Auto Alchemy',
    description:
      'Compare Paint Protection Film (PPF), Ceramic Coating, and Graphene Coating by purpose, protection scope, layered anatomy, and routine upkeep.',
  },
  gallery: {
    title: 'Studio Gallery — Auto Alchemy',
    description:
      'Browse Auto Alchemy detailing and paint protection photography filtered by PPF, ceramic coating, and graphene treatments.',
  },
  contact: {
    title: 'Contact & Studio Hours — Auto Alchemy',
    description:
      'Find studio address, opening hours, map directions, direct phone, and WhatsApp booking details for Auto Alchemy.',
  },
  book: {
    title: 'Book a Service — Auto Alchemy',
    description:
      'Request a PPF, ceramic coating, or graphene detailing inspection for your luxury or muscle car directly via WhatsApp.',
  },
  privacy: {
    title: 'Privacy Notice — Auto Alchemy',
    description:
      'Read how Auto Alchemy handles your privacy on this static website: zero tracking cookies, zero databases, and direct WhatsApp booking handoff.',
  },
  'not-found': {
    title: 'Page Not Found (404) — Auto Alchemy',
    description:
      'The requested page could not be found. Return to Auto Alchemy home or explore services, gallery, and booking.',
  },
};

export function applyRouteMeta(route: RouteKey): void {
  const meta = ROUTE_META[route];
  document.title = meta.title;

  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) {
    descTag.setAttribute('content', meta.description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', meta.title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', meta.description);
  }
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.setAttribute('content', meta.title);
  }
  const twitterDesc = document.querySelector('meta[name="twitter:description"]');
  if (twitterDesc) {
    twitterDesc.setAttribute('content', meta.description);
  }

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', window.location.origin + window.location.pathname);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', window.location.origin + window.location.pathname);
}
