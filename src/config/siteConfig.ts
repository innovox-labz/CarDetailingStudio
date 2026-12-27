/**
 * AUTO ALCHEMY — SINGLE EDITABLE SITE CONFIGURATION
 * -----------------------------------------------------------------------------
 * Replace every bracketed placeholder value below before launching publicly.
 * Keep phone numbers, WhatsApp digits, map URLs, street address, and hours
 * updated in this one file.
 *
 * Content integrity rule:
 * Do NOT add unverified claims, prices, warranties, reviews, star ratings,
 * or certifications unless they are true, documented, and approved by the studio.
 */

export type ServiceId = 'ppf' | 'ceramic' | 'graphene';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  purpose: string;
  protection: string;
  upkeep: string;
  surfaceFinish: string;
  bestFor: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  isIllustrativePlaceholder: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  service: ServiceId;
  serviceLabel: string;
  vehicleNote: string;
  caption: string;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface WhyUsPoint {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Auto Alchemy',
    tagline: 'Surface Protection Studio',
    heroHeadline: 'Paint Protection Built for Luxury and Muscle',
    heroSubhead:
      'Dedicated bay work for PPF, ceramic, and graphene coating. No guesswork, no rushed turnarounds—compare options and book your inspection directly on WhatsApp.',
    focusLine: 'PPF · Ceramic Coating · Graphene Coating',
    cityRegionLabel: '[CITY / REGION PLACEHOLDER]',
  },

  /**
   * Editable contact details (clearly labelled placeholders).
   * - phoneHref: digits and leading + only (e.g. "+15550109999")
   * - whatsappDigits: country code + digits only, NO spaces, +, or dashes (e.g. "15550109999")
   * - mapUrl: replace with your verified Google Maps or Apple Maps share URL
   */
  contact: {
    addressLine1: '[STUDIO STREET ADDRESS]',
    addressLine2: '[CITY, STATE / PROVINCE, POSTAL CODE]',
    country: '[COUNTRY]',
    hours: [
      { days: 'Mon – Fri', time: '[09:00 – 18:00 PLACEHOLDER]' },
      { days: 'Saturday', time: '[10:00 – 16:00 PLACEHOLDER]' },
      { days: 'Sunday', time: '[CLOSED / BY APPOINTMENT PLACEHOLDER]' },
    ],
    phoneDisplay: '[+00 000 000 0000]',
    phoneHref: 'tel:+000000000000',
    whatsappDisplay: '[+00 000 000 0000]',
    whatsappDigits: '000000000000',
    emailDisplay: '[STUDIO@EXAMPLE.COM]',
    mapUrl: 'https://maps.google.com/?q=Studio+Address+Placeholder',
    mapLabel: '[OPEN STUDIO LOCATION ON MAPS]',
    instagramUrl: '', // Optional: add verified URL when live
    privacyUpdatedDate: '[LAST UPDATED: EDIT DATE]',
    copyrightYear: '2026',
  },

  assets: {
    heroImage: '/src/assets/images/hero_muscle_dark_1798356933905.jpg',
    heroImageAlt:
      'Dark obsidian muscle coupe inside a charcoal detailing studio reflecting overhead linear LED lighting strips',
    beforeImage: '/src/assets/images/before_swirls_1798356933697.jpg',
    beforeImageAlt:
      'Close-up of a dark car hood under an inspection ring lamp showing visible swirl marks, fine scratches, and paint haze',
    afterImage: '/src/assets/images/after_mirror_1798356935397.jpg',
    afterImageAlt:
      'Close-up of a corrected dark car hood under an inspection ring lamp showing crisp mirror reflection with reduced marring',
  },

  services: [
    {
      id: 'ppf',
      index: '01',
      name: 'Paint Protection Film (PPF)',
      shortName: 'PPF',
      headline: 'Physical barrier against road impact',
      summary:
        'Optically clear polyurethane film laid over high-impact zones or full body panels to absorb stone chips, grit, and light abrasions before they reach factory paint.',
      purpose: 'Shield factory paint from physical impact and abrasion',
      protection: 'Stone chips, road debris, bug splatter, light scuffs, and UV fading',
      upkeep: 'Hand wash with pH-neutral soap; inspect film edges during routine washes',
      surfaceFinish: 'Available in gloss or satin appearance depending on film selection',
      bestFor: 'Highway drivers, track-day builds, front clips, and fresh dark paintwork',
      highlights: [
        'Targeted front-end or full-body coverage options',
        'Helps keep original factory paint intact beneath the film',
        'Can be paired with ceramic or graphene top layers',
      ],
      image: '/src/assets/images/gallery_ppf_gt_1798356933938.jpg',
      imageAlt:
        'Installer wearing black gloves carefully applying clear paint protection film onto the sculpted front fender of a graphite sports coupe',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'ceramic',
      index: '02',
      name: 'Ceramic Coating',
      shortName: 'Ceramic',
      headline: 'Hydrophobic clarity and chemical resistance',
      summary:
        'Liquid silicon-based coating cured onto prepared paint to tighten water beading, resist road grime and UV oxidation, and simplify regular hand washing.',
      purpose: 'Enhance gloss clarity and reduce contamination bonding',
      protection: 'UV rays, water spotting resistance, road film, bird droppings, and light chemicals',
      upkeep: 'Two-bucket hand wash; avoid harsh automatic brush tunnels; periodic topper if desired',
      surfaceFinish: 'Sharp, glassy high-gloss finish accentuating curves and metallic flake',
      bestFor: 'Garage-kept luxury cars, weekend cruisers, and owners seeking easier washes',
      highlights: [
        'Bonds directly to prepped, decontaminated clear coat',
        'Creates strong water beading for cleaner rinsing',
        'No physical rock-chip shielding compared to PPF',
      ],
      image: '/src/assets/images/gallery_ceramic_beading_1798356936382.jpg',
      imageAlt:
        'Close-up macro view of uniform spherical water droplets beading sharply across a dark metallic car hood',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'graphene',
      index: '03',
      name: 'Graphene Coating',
      shortName: 'Graphene',
      headline: 'Slick dark finish with low water-spot tendency',
      summary:
        'Graphene-infused protective coating engineered for dark and deep-toned bodywork, offering pronounced surface slickness, heat dissipation characteristics, and crisp depth.',
      purpose: 'Deliver high slickness, dark paint depth, and easier rinse maintenance',
      protection: 'Environmental fallout, UV exposure, road grime, and reduced water-spot etching tendency',
      upkeep: 'Gentle hand wash with clean microfiber mitts; dry promptly with soft towels',
      surfaceFinish: 'Deep, slick, warm-dark sheen suited to black, grey, and rich metallic finishes',
      bestFor: 'Dark muscle cars, outdoor-parked daily drivers, and owners prioritizing slickness',
      highlights: [
        'Pronounced slick feel during washing and drying',
        'Formulated to help water sheet and bead cleanly',
        'Best evaluated alongside ceramic based on parking habits',
      ],
      image: '/src/assets/images/gallery_graphene_muscle_1798356935897.jpg',
      imageAlt:
        'Rear three-quarter studio view of a wide-body dark gunmetal muscle coupe with deep slick graphene finish under overhead lights',
      isIllustrativePlaceholder: true,
    },
  ] as ServiceItem[],

  comparisonRows: [
    {
      criterion: 'Core Purpose',
      ppf: 'Physical barrier that absorbs impact before it hits paint',
      ceramic: 'Hydrophobic chemical layer that boosts gloss and ease of cleaning',
      graphene: 'Slick carbon-infused layer focused on dark depth and easy drying',
    },
    {
      criterion: 'Physical Impact (Chips)',
      ppf: 'Designed to resist stone chips, gravel, and light scuffs',
      ppfStrong: true,
      ceramic: 'Minimal resistance to rock chips or sharp debris',
      graphene: 'Minimal resistance to rock chips or sharp debris',
    },
    {
      criterion: 'Chemical & UV Shield',
      ppf: 'Helps block UV fading, bug acid, and surface staining',
      ceramic: 'Strong resistance to UV oxidation, grime, and road film',
      graphene: 'Strong resistance to grime and reduced water-spot tendency',
    },
    {
      criterion: 'Surface Appearance',
      ppf: 'Clear gloss or satin film matching panel lines',
      ceramic: 'Bright, crisp, glass-like optical reflection',
      graphene: 'Deep, darkened, slick satin-gloss richness',
    },
    {
      criterion: 'Routine Upkeep',
      ppf: 'Hand wash gently; avoid aggressive high-pressure spray at edges',
      ceramic: 'pH-neutral hand wash; avoid brush tunnels to preserve slickness',
      graphene: 'pH-neutral hand wash; blot or blow dry to keep finish clean',
    },
    {
      criterion: 'Layering Option',
      ppf: 'Can be topped with ceramic or graphene for easier washing',
      ceramic: 'Can be applied over PPF or directly onto corrected paint',
      graphene: 'Can be applied over PPF or directly onto corrected paint',
    },
  ],

  whyUs: [
    {
      index: '01',
      title: 'Inspection Before Recommendation',
      description:
        'Every vehicle starts under dedicated inspection lighting so you only discuss treatments that match your actual paint condition and how you drive.',
    },
    {
      index: '02',
      title: 'Preparation Sets the Result',
      description:
        'Coatings and films only perform as well as the surface underneath. Decontamination and careful surface prep come before any protection touches the panel.',
    },
    {
      index: '03',
      title: 'Straight Answers on Trade-Offs',
      description:
        'Ceramic will not stop gravel chips, and PPF is not necessary on every panel. We lay out the purpose and limits of each service plainly.',
    },
    {
      index: '04',
      title: 'Direct Owner Communication',
      description:
        'Bookings and quotes are confirmed directly with the studio via WhatsApp or phone—no call centers, automated funnels, or hidden add-ons.',
    },
  ] as WhyUsPoint[],

  processSteps: [
    {
      number: '01',
      title: 'Walkaround & Lighting Inspection',
      description:
        'We check existing paint defects, prior repaints, rock-chip zones, and your driving habits to agree on a clear scope before booking bay time.',
      detail: 'Scope agreed upfront',
    },
    {
      number: '02',
      title: 'Safe Wash & Decontamination',
      description:
        'Multi-stage hand wash followed by iron and clay decontamination to lift bonded fallout so panels are clean prior to correction or wrapping.',
      detail: 'Clean bare clear coat',
    },
    {
      number: '03',
      title: 'Correction, Film, or Coating',
      description:
        'Surface polishing where requested, followed by controlled application of PPF, ceramic, or graphene inside an enclosed, lit studio bay.',
      detail: 'Controlled bay work',
    },
    {
      number: '04',
      title: 'Final Check & Care Walkthrough',
      description:
        'Edges, seams, and coated panels are inspected under studio lighting before handover, along with straightforward wash and upkeep guidance.',
      detail: 'Upkeep guide included',
    },
  ] as ProcessStep[],

  gallery: [
    {
      id: 'ppf-fender',
      title: 'Front Fender Film Alignment',
      service: 'ppf',
      serviceLabel: 'PPF',
      vehicleNote: 'Illustrative Studio Image · Sports Coupe',
      caption:
        'Precision squeegee alignment of optically clear paint protection film along a high-impact curved front fender.',
      image: '/src/assets/images/gallery_ppf_gt_1798356933938.jpg',
      imageAlt: 'Installer smoothing clear PPF across the front fender of a dark grey sports coupe',
      isIllustrative: true,
    },
    {
      id: 'ceramic-beads',
      title: 'Hydrophobic Surface Behaviour',
      service: 'ceramic',
      serviceLabel: 'Ceramic',
      vehicleNote: 'Illustrative Studio Image · Dark Metallic',
      caption:
        'Tight, even water beading across a prepared metallic hood showing reduced surface tension during rinsing.',
      image: '/src/assets/images/gallery_ceramic_beading_1798356936382.jpg',
      imageAlt: 'Macro photo of water droplets tightly beading across a ceramic-coated dark hood',
      isIllustrative: true,
    },
    {
      id: 'graphene-rear',
      title: 'Deep Gunmetal Graphene Finish',
      service: 'graphene',
      serviceLabel: 'Graphene',
      vehicleNote: 'Illustrative Studio Image · Widebody Coupe',
      caption:
        'Clean linear light reflection across dark bodywork highlighting surface slickness and depth.',
      image: '/src/assets/images/gallery_graphene_muscle_1798356935897.jpg',
      imageAlt: 'Widebody dark muscle coupe rear three-quarter view inside charcoal studio bay',
      isIllustrative: true,
    },
    {
      id: 'ppf-full-studio',
      title: 'Obsidian Muscle Studio Profile',
      service: 'ppf',
      serviceLabel: 'PPF',
      vehicleNote: 'Illustrative Studio Image · Luxury Muscle',
      caption:
        'High-gloss dark body lines prepared for clear impact protection under overhead bay inspection bars.',
      image: '/src/assets/images/hero_muscle_dark_1798356933905.jpg',
      imageAlt: 'Black muscle coupe parked inside a dark concrete studio under LED light bars',
      isIllustrative: true,
    },
    {
      id: 'ceramic-mirror',
      title: 'Swirl-Finder Inspection Panel',
      service: 'ceramic',
      serviceLabel: 'Ceramic',
      vehicleNote: 'Illustrative Studio Image · Post-Correction',
      caption:
        'Close-range inspection ring reflection showing clean optical clarity prior to final sealing.',
      image: '/src/assets/images/after_mirror_1798356935397.jpg',
      imageAlt: 'Mirror-gloss corrected black paint panel reflecting a circular LED inspection lamp',
      isIllustrative: true,
    },
    {
      id: 'graphene-prep',
      title: 'Pre-Correction Defect Mapping',
      service: 'graphene',
      serviceLabel: 'Graphene',
      vehicleNote: 'Illustrative Studio Image · Inspection Stage',
      caption:
        'Harsh swirl-finder lighting exposes wash marring and haze before polishing and coating begin.',
      image: '/src/assets/images/before_swirls_1798356933697.jpg',
      imageAlt: 'Dark car hood panel under LED lamp displaying circular swirl marks prior to correction',
      isIllustrative: true,
    },
  ] as GalleryItem[],

  faqs: [
    {
      id: 'ppf-vs-ceramic',
      question: 'Should I choose PPF, ceramic coating, or graphene coating?',
      answer:
        'Choose PPF if your main concern is physical damage like stone chips, gravel rash, and light scuffs on highways or track roads. Choose ceramic or graphene coating if your goal is easier washing, water beading, UV/grime resistance, and deeper gloss—these coatings do not stop rock chips. Many owners combine PPF on high-impact front panels with ceramic or graphene over the rest of the vehicle.',
    },
    {
      id: 'pricing-timing',
      question: 'How are quotes and turnaround times determined?',
      answer:
        'Pricing and bay time depend on your exact vehicle size, paint condition, panel coverage, and whether paint correction is needed beforehand. Send your car model, chosen service, and preferred date through the booking form to discuss an accurate studio quote directly on WhatsApp—no automated or fixed prices are listed on this site.',
    },
    {
      id: 'paint-correction',
      question: 'Does my car need paint correction before a coating?',
      answer:
        'Coatings lock in whatever finish sits beneath them. If your paint has heavy wash swirls, haze, or oxidation, polishing is recommended before applying ceramic or graphene so clarity is restored first. We verify actual panel condition during the studio walkaround.',
    },
    {
      id: 'maintenance',
      question: 'How should I wash my car after PPF or coating?',
      answer:
        'Use gentle hand washing with pH-neutral car shampoo, clean microfiber wash mitts, and soft drying towels. Avoid automatic brush car washes and harsh alkaline cleaners. For PPF, keep pressure-washer nozzles at a safe distance away from film edges.',
    },
    {
      id: 'booking-privacy',
      question: 'What happens to my details when I submit the booking form?',
      answer:
        'Nothing is sent to or stored on a website server or database. The form validates your entries directly in your browser and generates a pre-filled WhatsApp message link containing only what you typed. You decide when to open WhatsApp and send it.',
    },
    {
      id: 'placeholders',
      question: 'Why do contact fields and gallery captions show placeholder labels?',
      answer:
        'This build uses clearly labelled placeholders for studio address, phone, WhatsApp number, opening hours, and illustrative imagery so no unverified reviews, ratings, certifications, warranties, or prices are fabricated. All business details can be updated from one configuration file.',
    },
  ] as FaqItem[],

  booking: {
    services: [
      'Paint Protection Film (PPF)',
      'Ceramic Coating',
      'Graphene Coating',
      'Not Sure — Advise on Inspection',
    ],
    limits: {
      nameMax: 80,
      carModelMax: 80,
      notesMax: 240,
      maxDaysAhead: 180,
    },
  },
} as const;
