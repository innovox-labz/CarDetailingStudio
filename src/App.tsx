import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { PageIntro } from './components/PageIntro';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PpfLayersSection } from './components/PpfLayersSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyUsSection } from './components/WhyUsSection';
import { ProcessSection } from './components/ProcessSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { PrivacyPage } from './components/PrivacyPage';
import { NotFoundPage } from './components/NotFoundPage';
import { applyRouteMeta, resolveRoute, ROUTE_PATHS, type RouteKey } from './utils/navigation';

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => resolveRoute(window.location.pathname));
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    applyRouteMeta(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: Exclude<RouteKey, 'not-found'>) => {
    const targetPath = ROUTE_PATHS[nextRoute];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookWithService = useCallback(
    (serviceName?: string) => {
      if (serviceName) {
        setSelectedService(serviceName);
      }
      if (route === 'home') {
        const bookingEl = document.getElementById('book');
        if (bookingEl) {
          bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate('book');
    },
    [navigate, route]
  );

  // Strict #0E0F12 (base) <-> #15171B (alt) footer alternation per route
  const footerSurface: 'base' | 'alt' =
    route === 'home' ? 'base' : 'alt';

  return (
    <div className="min-h-screen bg-[#0E0F12] text-[#D6D8DC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#C1121F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Header currentRoute={route} onNavigate={navigate} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {route === 'home' && (
          <>
            {/* 01: #0E0F12 */}
            <Hero
              onBookClick={() => handleBookWithService()}
              onServicesClick={() => navigate('services')}
            />
            {/* 02: #15171B + studio glow */}
            <BeforeAfterSlider surface="alt" />
            {/* 03: #0E0F12 */}
            <PpfLayersSection surface="base" />
            {/* 04: #15171B + carbon weave + studio glow */}
            <ServicesSection
              mode="preview"
              surface="alt"
              onSelectServiceForBooking={(name) => handleBookWithService(name)}
              onViewAllServices={() => navigate('services')}
            />
            {/* 05: #0E0F12 */}
            <ProcessSection surface="base" />
            {/* 06: #15171B + studio glow */}
            <GallerySection
              mode="preview"
              surface="alt"
              onViewAllGallery={() => navigate('gallery')}
            />
            {/* 07: #0E0F12 */}
            <WhyUsSection surface="base" />
            {/* 08: #15171B */}
            <FaqSection surface="alt" />
            {/* 09: #0E0F12 + carbon weave + studio glow */}
            <BookingSection
              surface="base"
              preselectedService={selectedService}
              onOpenPrivacy={() => navigate('privacy')}
            />
            {/* 10: #15171B */}
            <ContactSection
              compact
              surface="alt"
              onOpenContactPage={() => navigate('contact')}
            />
          </>
        )}

        {route === 'services' && (
          <>
            {/* #0E0F12 */}
            <PageIntro
              surface="base"
              kicker="Services & Protection"
              title="PPF, Ceramic & Graphene"
              description="Detailed breakdown of physical impact film, hydrophobic ceramic coating, and slick graphene protection—plus the three-layer anatomy sitting above your factory paint."
            />
            {/* #15171B + carbon weave + studio glow */}
            <ServicesSection
              mode="full"
              surface="alt"
              onSelectServiceForBooking={(name) => {
                setSelectedService(name);
                navigate('book');
              }}
            />
            {/* #0E0F12 */}
            <PpfLayersSection surface="base" />
            {/* #15171B + studio glow */}
            <BeforeAfterSlider surface="alt" />
            {/* #0E0F12 */}
            <FaqSection surface="base" />
          </>
        )}

        {route === 'gallery' && (
          <>
            {/* #0E0F12 */}
            <PageIntro
              surface="base"
              kicker="Studio Gallery"
              title="Filter Work by Service"
              description="Explore paint protection film, ceramic beading, and graphene studio frames. Select any image for a full-screen preview with keyboard navigation."
            />
            {/* #15171B + studio glow */}
            <GallerySection mode="full" surface="alt" />
            {/* #0E0F12 + carbon weave + studio glow */}
            <BookingSection
              surface="base"
              preselectedService={selectedService}
              onOpenPrivacy={() => navigate('privacy')}
            />
          </>
        )}

        {route === 'contact' && (
          <>
            {/* #0E0F12 */}
            <PageIntro
              surface="base"
              kicker="Contact Studio"
              title="Reach Auto Alchemy"
              description="Find our studio address, opening hours, map directions, phone, and WhatsApp contact details. All bracketed values can be updated in src/config/siteConfig.ts."
            />
            {/* #15171B */}
            <ContactSection surface="alt" />
            {/* #0E0F12 + carbon weave + studio glow */}
            <BookingSection
              surface="base"
              preselectedService={selectedService}
              onOpenPrivacy={() => navigate('privacy')}
            />
          </>
        )}

        {route === 'book' && (
          <>
            {/* #0E0F12 */}
            <PageIntro
              surface="base"
              kicker="Direct Booking"
              title="Request an Inspection"
              description="Complete your vehicle details below to prepare a URL-encoded WhatsApp message locally in your browser. Nothing is stored on any server."
            />
            {/* #15171B + carbon weave + studio glow */}
            <BookingSection
              surface="alt"
              preselectedService={selectedService}
              onOpenPrivacy={() => navigate('privacy')}
            />
            {/* #0E0F12 */}
            <ContactSection
              compact
              surface="base"
              onOpenContactPage={() => navigate('contact')}
            />
          </>
        )}

        {route === 'privacy' && <PrivacyPage onBackHome={() => navigate('home')} />}

        {route === 'not-found' && (
          <NotFoundPage
            onBackHome={() => navigate('home')}
            onOpenBooking={() => navigate('book')}
          />
        )}
      </main>

      <Footer surface={footerSurface} onNavigate={navigate} />

      <MobileStickyBar onBookClick={() => handleBookWithService()} />
    </div>
  );
}
