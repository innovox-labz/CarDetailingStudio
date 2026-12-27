import { SITE_CONFIG } from '../config/siteConfig';

export interface BookingFormValues {
  name: string;
  carModel: string;
  service: string;
  preferredDate: string;
  notes: string;
}

export interface BookingFormErrors {
  name?: string;
  carModel?: string;
  service?: string;
  preferredDate?: string;
  notes?: string;
}

/**
 * Removes ASCII control characters and normalizes repeated whitespace.
 * Safe plain-text output; rendered exclusively via React text nodes.
 */
export function sanitizePlainText(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Formats today's local date as YYYY-MM-DD for native <input type="date"> bounds.
 */
export function getLocalIsoDate(offsetDays = 0): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};
  const { limits, services } = SITE_CONFIG.booking;

  const rawName = values.name.trim();
  if (!rawName) {
    errors.name = 'Enter your name.';
  } else if (rawName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (rawName.length > limits.nameMax) {
    errors.name = `Name must be ${limits.nameMax} characters or fewer.`;
  } else if (!/^[\p{L}\p{M}\s.'-]+$/u.test(rawName)) {
    errors.name = 'Use letters, spaces, hyphens, apostrophes, or periods only.';
  }

  const rawCar = values.carModel.trim();
  if (!rawCar) {
    errors.carModel = 'Enter your car make and model (for example, 2024 Mustang Dark Horse).';
  } else if (rawCar.length < 2) {
    errors.carModel = 'Car model must be at least 2 characters.';
  } else if (rawCar.length > limits.carModelMax) {
    errors.carModel = `Car model must be ${limits.carModelMax} characters or fewer.`;
  } else if (!/^[\p{L}\p{N}\s.,'&/()-]+$/u.test(rawCar)) {
    errors.carModel = 'Remove unusual symbols from the car model field.';
  }

  if (!services.includes(values.service as (typeof services)[number])) {
    errors.service = 'Select one of the listed detailing services.';
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!values.preferredDate) {
    errors.preferredDate = 'Choose a preferred date.';
  } else if (!datePattern.test(values.preferredDate)) {
    errors.preferredDate = 'Use a valid calendar date.';
  } else {
    const minDate = getLocalIsoDate(0);
    const maxDate = getLocalIsoDate(limits.maxDaysAhead);
    if (values.preferredDate < minDate) {
      errors.preferredDate = 'Preferred date cannot be in the past.';
    } else if (values.preferredDate > maxDate) {
      errors.preferredDate = `Choose a date within the next ${limits.maxDaysAhead} days.`;
    }
  }

  const cleanNotes = sanitizePlainText(values.notes, limits.notesMax + 10);
  if (cleanNotes.length > limits.notesMax) {
    errors.notes = `Notes must be ${limits.notesMax} characters or fewer.`;
  }

  return errors;
}

export function buildWhatsAppMessage(values: BookingFormValues): string {
  const { limits } = SITE_CONFIG.booking;
  const name = sanitizePlainText(values.name, limits.nameMax);
  const carModel = sanitizePlainText(values.carModel, limits.carModelMax);
  const service = sanitizePlainText(values.service, 60);
  const date = sanitizePlainText(values.preferredDate, 10);
  const notes = sanitizePlainText(values.notes, limits.notesMax);

  const lines = [
    `Hello ${SITE_CONFIG.brand.name}, I would like to request a detailing booking.`,
    '',
    `Name: ${name}`,
    `Vehicle: ${carModel}`,
    `Service: ${service}`,
    `Preferred Date: ${date}`,
  ];

  if (notes) {
    lines.push(`Notes: ${notes}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const safeDigits = SITE_CONFIG.contact.whatsappDigits.replace(/\D/g, '').slice(0, 15);
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brand.name}, I have a question about paint protection services.`
  );
}
