/**
 * Monolith Auto Atelier — single source of truth for ALL site copy.
 * Every fact below comes from specs/01-client-dossier.json / intake/raw-notes.md.
 * Nothing is invented: no star rating or review count (none provided), no price
 * for Wheel & Brake Caliper Ceramic Protection (none provided), no years in
 * business, no named installers beyond Daniel Mercer. Missing facts live in
 * MISSING_ASSETS.md until the client supplies them.
 */

export interface ServiceItem {
  name: string;
  priceNote: string;
  blurb: string;
}

export interface ReviewItem {
  text: string;
  author: string;
  detail: string;
}

export interface ProcessStep {
  title: string;
  blurb: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const whatsappNumber = '15125550194';

export const site = {
  businessName: 'Monolith Auto Atelier',
  category: 'Luxury Paint Protection Film (PPF), Ceramic Coating & Paint Correction Studio',
  city: 'Austin, TX, United States',
  addressStreet: '4120 S Congress Ave, Suite 104',
  addressLocality: 'Austin',
  addressRegion: 'TX',
  postalCode: '78745',
  addressCountry: 'US',
  addressLine: '4120 S Congress Ave, Suite 104, Austin, TX 78745',
  phoneDisplay: '+1 (512) 555-0194',
  phoneHref: 'tel:+15125550194',
  whatsappHref:
    'https://wa.me/' + whatsappNumber + '?text=' +
    encodeURIComponent(
      "Hi Monolith Auto Atelier, I'd like to book an appointment. Please share the next available time and what you need from me first."
    ),
  whatsappShortHref:
    'https://wa.me/' + whatsappNumber + '?text=' +
    encodeURIComponent('Hi Monolith Auto Atelier — booking inquiry.'),
  email: 'studio@monolithautoatelier.example',
  quoteHref:
    'mailto:studio@monolithautoatelier.example?subject=' +
    encodeURIComponent('Quote request — Monolith Auto Atelier'),
  hours: {
    summary: 'Tue–Sat 9:00 AM – 6:00 PM',
    note: 'By appointment only',
    schema: [
      {
        day: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  },
  ownerName: 'Daniel Mercer',
  ownerRole: 'Lead Paint Correction Specialist',
  teamNote: 'Certified PPF Installers',
  logo: {
    src: '/images/logo.webp',
    alt: 'Monolith Auto Atelier logo',
  },
  seo: {
    title: 'Monolith Auto Atelier | Luxury PPF, Ceramic Coating & Paint Correction in Austin, TX',
    description:
      'Luxury paint protection film, ceramic coating and multi-stage paint correction in Austin, TX. Full-body PPF from $5,500+, track pack from $2,100+, ceramic coating from $1,250+. By appointment only — send a booking inquiry.',
    ogImage: '/images/og-image.jpg',
  },
  footer: {
    blurb:
      'A luxury PPF, ceramic coating and paint correction studio on S Congress Ave in Austin — climate-controlled, dust-free, and by appointment only.',
    copyrightName: 'Monolith Auto Atelier',
    credit: 'Concept showcase designed & built by Ayan Ali',
  },
};

export const hero = {
  eyebrow: 'Luxury PPF · Ceramic Coating · Paint Correction — Austin, TX',
  headline: "Paint protection that disappears. Gloss that doesn't.",
  subcopy:
    'We protect and perfect paint in a climate-controlled, dust-free bay — wrapped-edge film, panel-by-panel paint readings, and a final light-tunnel inspection before your car leaves. Every appointment starts with a booking inquiry.',
  whatsappCta: 'Book an appointment',
  callCta: 'Call the studio',
  priceStrip: [
    { value: '$850+', label: 'Paint correction, from' },
    { value: '$2,100+', label: 'Track pack front-end PPF, from' },
    { value: '$5,500+', label: 'Full-body self-healing PPF, from' },
  ],
  heroImage: {
    src: '/images/hero-studio.webp',
    alt: 'A grey sports coupe under hexagonal studio lights inside the dark Monolith Auto Atelier installation bay',
  },
};

export const trustItems = [
  {
    title: '10-year manufacturer PPF warranty',
    text: 'Coverage you can point to when you ask us about film packages.',
  },
  {
    title: 'Climate-controlled, dust-free bay',
    text: 'Film and coating go on in a clean, controlled installation space.',
  },
  {
    title: 'Digital paint depth reports',
    text: 'Paint thickness measured and walked through with you, panel by panel.',
  },
  {
    title: 'Enclosed vehicle drop-off',
    text: 'Your car comes in and stays indoors while the work is done.',
  },
];

export const packagesHeading = {
  eyebrow: 'Packages',
  title: 'Protection, priced before you commit',
  intro:
    'Starting prices for the work most cars come in for. Send a booking inquiry and we will confirm the scope for your car.',
};

export const services: ServiceItem[] = [
  {
    name: 'Full-Body Self-Healing PPF',
    priceNote: 'from $5,500+',
    blurb:
      'Our most complete film package — self-healing paint protection film wrapped over the full body with precision, tucked edges for a clean finish.',
  },
  {
    name: 'Track Pack Front-End PPF',
    priceNote: 'from $2,100+',
    blurb:
      'Front-end film coverage for the panels that take the hits on the road — installed with the same wrapped-edge precision as a full body.',
  },
  {
    name: '9H Ceramic Coating & Hydrophobic Sealant',
    priceNote: 'from $1,250+',
    blurb:
      'A 9H ceramic coating and hydrophobic sealant over corrected paint — water beads and rolls clean off the surface you can see in the photos.',
  },
  {
    name: 'Multi-Stage Paint Correction',
    priceNote: 'from $850+',
    blurb:
      'Staged correction to refine the finish before film or coating goes on — starting with digital paint thickness readings, panel by panel.',
  },
  {
    name: 'Wheel & Brake Caliper Ceramic Protection',
    priceNote: 'Price on request',
    blurb:
      'Ceramic protection for wheels and brake calipers. Ask us about adding it to a correction, coating, or PPF booking.',
  },
];

export const showcase = {
  ppf: {
    src: '/images/ppf-install.webp',
    alt: 'Gloved hands applying clear paint protection film to a black car fender with a squeegee',
    caption: 'Wrapped-edge film, applied by hand',
  },
  ceramic: {
    src: '/images/ceramic-beading.webp',
    alt: 'Water beading on deep blue ceramic-coated paint',
    caption: 'Hydrophobic ceramic — water beads, not soaks',
  },
  inspection: {
    src: '/images/paint-inspection.webp',
    alt: 'A specialist inspecting a dark car paint finish under bright studio lighting',
    caption: 'Readings first, then correction',
  },
  video: {
    src: '/images/gloss-showcase.mp4',
    poster: '/images/gloss-showcase-poster.webp',
    heading: 'Gloss, checked under the lights',
    text: 'After film or coating, every car cures for 24 hours under infrared, then faces a final light-tunnel inspection. This is the finish we hand back — reflections sharp enough to read the ceiling in.',
  },
};

export const processHeading = {
  eyebrow: 'How we work',
  title: 'Four steps. No shortcuts.',
  intro:
    'Daniel Mercer, our Lead Paint Correction Specialist, leads the correction work with our Certified PPF Installers — and you see the readings before we touch the car.',
};

export const processSteps: ProcessStep[] = [
  {
    title: 'Digital Paint Thickness Inspection',
    blurb:
      'We measure paint depth digitally, panel by panel, and walk you through the readings before any work starts.',
  },
  {
    title: 'Climate-Controlled Decontamination & Multi-Stage Correction',
    blurb:
      'In our climate-controlled, dust-free bay the surface is decontaminated, then corrected in stages to the measured plan.',
  },
  {
    title: 'Precision Wrapped-Edge Film & Coating Application',
    blurb:
      'Film and coating are applied with wrapped edges — the tucked, invisible finish our customers notice in sunlight.',
  },
  {
    title: '24-Hour Infrared Cure & Final Light Tunnel Inspection',
    blurb:
      'Your car cures for 24 hours under infrared light, then passes a final light-tunnel inspection before handover.',
  },
];

export const reviewsHeading = {
  eyebrow: 'From our customers',
  title: 'Edges tucked invisibly. Readings explained.',
  intro: 'In their own words.',
};

export const reviews: ReviewItem[] = [
  {
    text: 'Brought my 911 in for full front PPF and two-stage correction. Every edge is tucked invisibly and the gloss under direct sunlight looks better than factory delivery.',
    author: 'Marcus R.',
    detail: 'Full front PPF + two-stage correction',
  },
  {
    text: 'Daniel walked me through paint readings panel by panel before touching the car. Zero shortcuts, spotless bay, worth every dollar.',
    author: 'David K.',
    detail: 'Paint readings, panel by panel',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'How do I book, and when are you open?',
    answer:
      'We work by appointment only, Tuesday to Saturday, 9:00 AM to 6:00 PM. Send a booking inquiry by phone or email and we will arrange your appointment window.',
  },
  {
    question: 'What warranty comes with the film?',
    answer:
      'Our full-body and front-end PPF packages carry a 10-year manufacturer PPF warranty. Ask us to walk through what that covers for your package.',
  },
  {
    question: 'How much does wheel and caliper protection cost?',
    answer:
      'Wheel & Brake Caliper Ceramic Protection is priced per car and package — send us your vehicle details in a booking inquiry and we will quote it with the rest of your work.',
  },
  {
    question: 'Where do I drop off my car?',
    answer:
      'Drop-off is enclosed at our studio, 4120 S Congress Ave, Suite 104, Austin, TX 78745. Your car stays indoors in the climate-controlled bay while we work.',
  },
];

export const visit = {
  heading: 'Visit the bay on S Congress',
  blurb:
    'Enclosed drop-off, a climate-controlled dust-free bay, and digital paint depth reports on every job. Tell us what you drive and what you want protected — we will reply with the next appointment window.',
  whatsappCta: 'Send a booking inquiry',
};
