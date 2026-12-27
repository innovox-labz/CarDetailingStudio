import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getLocalIsoDate,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '../utils/validation';
import { ROUTE_PATHS } from '../utils/navigation';

interface BookingSectionProps {
  preselectedService?: string;
  surface?: 'base' | 'alt';
  onOpenPrivacy: () => void;
}

export function BookingSection({
  preselectedService,
  surface = 'base',
  onOpenPrivacy,
}: BookingSectionProps) {
  const { services, limits } = SITE_CONFIG.booking;
  const minDate = getLocalIsoDate(0);
  const maxDate = getLocalIsoDate(limits.maxDaysAhead);

  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';
  const fieldBaseClasses =
    'mt-2 block min-h-[48px] w-full border bg-[#1C1E23] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#B4B7BE] transition-colors focus:border-[#FFFFFF] [color-scheme:dark]';

  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    carModel: '',
    service:
      preselectedService && services.includes(preselectedService as (typeof services)[number])
        ? preselectedService
        : services[0],
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [preparedLink, setPreparedLink] = useState<{ url: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      preselectedService &&
      services.includes(preselectedService as (typeof services)[number])
    ) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setPreparedLink(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService, services]);

  const updateField = <K extends keyof BookingFormValues>(field: K, value: BookingFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedLink) {
      setPreparedLink(null);
    }
    if (copied) {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedLink(null);
      const firstErrorField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`booking-${firstErrorField}`);
      targetEl?.focus();
      return;
    }

    setErrors({});
    const message = buildWhatsAppMessage(values);
    const url = buildWhatsAppUrl(message);
    setPreparedLink({ url, message });
  };

  const handleCopyMessage = async () => {
    if (!preparedLink) return;
    try {
      await navigator.clipboard.writeText(preparedLink.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setPreparedLink(null);
    setCopied(false);
    setErrors({});
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className={`${surfaceClass} carbon-surface py-16 sm:py-20 lg:py-24 scroll-mt-16`}
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Direct Studio Booking</span>
            </p>
            <h2
              id="booking-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.45rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Book via WhatsApp
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
              Enter your vehicle and preferred inspection date. The form prepares a URL-encoded
              WhatsApp message locally inside your browser—zero server storage or tracking.
            </p>

            <dl className="mt-8 divide-y divide-[#B4B7BE]/22 border-t border-b border-[#B4B7BE]/22 text-sm">
              <div className="py-4">
                <dt className="font-semibold text-[#FFFFFF]">What happens next</dt>
                <dd className="mt-1 text-[#D6D8DC]">
                  Review the prepared message and open WhatsApp to send directly to the studio.
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold text-[#FFFFFF]">Privacy</dt>
                <dd className="mt-1 text-[#D6D8DC]">
                  Inputs never leave this browser tab until you open WhatsApp.{' '}
                  <a
                    href={ROUTE_PATHS.privacy}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPrivacy();
                    }}
                    className="text-[#E5E7EB] underline decoration-[#E5E7EB]/60 underline-offset-4 hover:text-[#FFFFFF] hover:decoration-[#C1121F]"
                  >
                    Read Privacy Notice
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className={`border border-[#B4B7BE]/22 ${cardBg} p-5 sm:p-8`}>
              {preparedLink ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4 border-b border-[#B4B7BE]/25 pb-5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#C1121F] text-[#FFFFFF]">
                      <Check className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase text-[#FFFFFF] sm:text-xl">
                        WhatsApp Message Ready
                      </h3>
                      <p className="mt-1 text-sm text-[#D6D8DC]">
                        Review your details below, then open WhatsApp to send the booking request.
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]">
                      Message Preview
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap break-words border border-[#6B7078] bg-[#1C1E23] p-4 font-sans text-sm leading-relaxed text-[#FFFFFF]">
                      {preparedLink.message}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={preparedLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#C1121F] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#6B7078] bg-[#1C1E23] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#E5E7EB] transition-colors hover:text-[#FFFFFF] whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                      <span>Edit Details</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#B4B7BE]">
                    Note: WhatsApp destination number currently uses placeholder{' '}
                    <span className="font-semibold text-[#FFFFFF]">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </span>
                    . Replace it in{' '}
                    <code className="text-[#FFFFFF]">src/config/siteConfig.ts</code> before launch.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errorCount > 0 && (
                    <div
                      role="alert"
                      className="border border-[#F48A91] bg-[#2A1114] p-4 text-sm text-[#FFFFFF]"
                    >
                      Please fix the{' '}
                      {errorCount === 1
                        ? 'highlighted field'
                        : `${errorCount} highlighted fields`}{' '}
                      below before preparing your WhatsApp message.
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        Your Name <span className="text-[#F7A3A9]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        maxLength={limits.nameMax}
                        autoComplete="name"
                        placeholder="Alex Rivera"
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`${fieldBaseClasses} ${
                          errors.name
                            ? 'border-[#F48A91]'
                            : 'border-[#6B7078] hover:border-[#B4B7BE]'
                        }`}
                      />
                      {errors.name && (
                        <p id="booking-name-error" className="mt-1.5 text-xs text-[#F7A3A9]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-carModel"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        Car Make &amp; Model <span className="text-[#F7A3A9]">*</span>
                      </label>
                      <input
                        id="booking-carModel"
                        name="carModel"
                        type="text"
                        required
                        maxLength={limits.carModelMax}
                        autoComplete="off"
                        placeholder="2024 Mustang Dark Horse"
                        value={values.carModel}
                        onChange={(e) => updateField('carModel', e.target.value)}
                        aria-invalid={Boolean(errors.carModel)}
                        aria-describedby={errors.carModel ? 'booking-carModel-error' : undefined}
                        className={`${fieldBaseClasses} ${
                          errors.carModel
                            ? 'border-[#F48A91]'
                            : 'border-[#6B7078] hover:border-[#B4B7BE]'
                        }`}
                      />
                      {errors.carModel && (
                        <p id="booking-carModel-error" className="mt-1.5 text-xs text-[#F7A3A9]">
                          {errors.carModel}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        Service <span className="text-[#F7A3A9]">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'booking-service-error' : undefined}
                        className={`${fieldBaseClasses} ${
                          errors.service
                            ? 'border-[#F48A91]'
                            : 'border-[#6B7078] hover:border-[#B4B7BE]'
                        }`}
                      >
                        {services.map((serviceName) => (
                          <option
                            key={serviceName}
                            value={serviceName}
                            className="bg-[#1C1E23] text-[#FFFFFF]"
                          >
                            {serviceName}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="booking-service-error" className="mt-1.5 text-xs text-[#F7A3A9]">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-preferredDate"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        Preferred Date <span className="text-[#F7A3A9]">*</span>
                      </label>
                      <input
                        id="booking-preferredDate"
                        name="preferredDate"
                        type="date"
                        required
                        min={minDate}
                        max={maxDate}
                        value={values.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? 'booking-preferredDate-error' : undefined
                        }
                        className={`${fieldBaseClasses} ${
                          errors.preferredDate
                            ? 'border-[#F48A91]'
                            : 'border-[#6B7078] hover:border-[#B4B7BE]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="booking-preferredDate-error"
                          className="mt-1.5 text-xs text-[#F7A3A9]"
                        >
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        Paint Notes <span className="text-[#B4B7BE] font-normal">(optional)</span>
                      </label>
                      <span className="text-xs text-[#B4B7BE] tabular-nums">
                        {values.notes.length} / {limits.notesMax}
                      </span>
                    </div>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={3}
                      maxLength={limits.notesMax}
                      placeholder="Current paint color, recent respray, or specific panels you want protected."
                      value={values.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                      className={`mt-2 block w-full resize-y border bg-[#1C1E23] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#B4B7BE] transition-colors focus:border-[#FFFFFF] [color-scheme:dark] ${
                        errors.notes
                          ? 'border-[#F48A91]'
                          : 'border-[#6B7078] hover:border-[#B4B7BE]'
                      }`}
                    />
                    {errors.notes && (
                      <p id="booking-notes-error" className="mt-1.5 text-xs text-[#F7A3A9]">
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C1121F] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] sm:w-auto whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                      <span>Prepare WhatsApp Booking</span>
                    </button>
                    <p className="text-xs text-[#B4B7BE]">
                      No data leaves your browser until you open WhatsApp.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
