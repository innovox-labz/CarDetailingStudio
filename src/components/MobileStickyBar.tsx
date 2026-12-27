import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildGeneralWhatsAppUrl } from '../utils/validation';

interface MobileStickyBarProps {
  onBookClick: () => void;
}

export function MobileStickyBar({ onBookClick }: MobileStickyBarProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <div
      role="region"
      aria-label="Quick studio actions"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#B4B7BE]/30 bg-[#0E0F12] lg:hidden"
    >
      <div className="grid h-14 grid-cols-3 divide-x divide-[#B4B7BE]/25">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-1.5 bg-[#0E0F12] text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#15171B] active:bg-[#1C1E23]"
        >
          <Phone className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 bg-[#0E0F12] text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#15171B] active:bg-[#1C1E23]"
        >
          <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="flex min-h-[44px] items-center justify-center gap-1.5 bg-[#C1121F] text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] active:bg-[#9E0E19]"
        >
          <CalendarCheck className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
}
