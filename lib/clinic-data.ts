export type ServiceIconKey =
  | 'stethoscope'
  | 'sparkles'
  | 'smile'
  | 'shield'
  | 'sun';

export type ServicePhotoKey =
  | 'general'
  | 'cosmetic'
  | 'orthodontics'
  | 'implants'
  | 'whitening';

export type ClinicalPhotoKey =
  | 'beforeDecayedMolar'
  | 'beforeFracturedMolar'
  | 'afterCleanMolar'
  | 'beforeTartarSame'
  | 'beforeYellowSame'
  | 'afterBrightSmile'
  | 'beforeChippedSame'
  | 'afterPerfectArch'
  | 'beforeVeneersSmile'
  | 'beforeBracesCrowding'
  | 'afterVeneers'
  | 'beforeOrthoSpacing'
  | 'beforeMissingTooth'
  | 'beforeDullStains'
  | 'afterImplantCrown';

export interface DentalService {
  id: ServicePhotoKey;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  startingPrice: string;
  comfortLevel: string;
  benefits: string[];
  icon: ServiceIconKey;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  unit: string;
  featured: boolean;
  badge?: string;
  serviceId: ServicePhotoKey;
  summary: string;
  features: string[];
}

export interface BeforeAfterCase {
  id: string;
  caseNumber: string;
  serviceId: ServicePhotoKey;
  serviceLabel: string;
  title: string;
  duration: string;
  beforeNote: string;
  afterNote: string;
  beforePhotoKey: ClinicalPhotoKey;
  afterPhotoKey: ClinicalPhotoKey;
}

export const WHATSAPP_NUMBER = '213674361675';

export const CLINIC_INFO = {
  address: '123 Wellness Avenue, Dubai, UAE',
  shortAddress: '123 Wellness Ave, Dubai, UAE',
  phoneDisplay: '+213 674 36 16 75',
  phoneHref: 'tel:+213674361675',
  email: 'hello@smileaura.ae',
  hours: 'Mon – Sat: 9:00 AM – 8:00 PM',
  sundayHours: 'Sun: By Appointment Only',
};

export const CLINIC_STATS = [
  {
    id: 'experience',
    value: '10+',
    label: 'Years Experience',
    icon: 'award' as const,
  },
  {
    id: 'patients',
    value: '25K+',
    label: 'Happy Patients',
    icon: 'users' as const,
  },
  {
    id: 'rating',
    value: '4.9/5',
    label: 'Rating',
    icon: 'star' as const,
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general',
    title: 'General Dentistry',
    subtitle: 'Preventive diagnostics & gentle clinical care',
    description:
      'Comprehensive digital oral examinations, ultrasonic hygiene scaling, and minimally invasive restorative treatments designed for lifelong dental wellness.',
    duration: '35–45 mins',
    startingPrice: '$49',
    comfortLevel: 'Painless numbing gel & quiet ultrasonic tools',
    benefits: [
      '3D intraoral digital scan with zero messy impressions',
      'Early cavity & enamel wear detection',
      'Personalized preventive hygiene roadmap',
    ],
    icon: 'stethoscope',
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    subtitle: 'Bespoke porcelain veneers & smile architecture',
    description:
      'Ultra-thin hand-crafted ceramic veneers and aesthetic bonding tailored to your facial proportions for luminous, natural-looking harmony.',
    duration: '60 mins',
    startingPrice: '$199',
    comfortLevel: 'Enamel-preserving micro-prep precision',
    benefits: [
      'Digital Smile Design preview before treatment',
      'Stain-resistant Swiss porcelain translucency',
      'Custom shade matching to natural dentition',
    ],
    icon: 'sparkles',
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics (Braces)',
    subtitle: 'Precision alignment with clear or ceramic braces',
    description:
      'Modern orthodontic alignment using ultra-discreet clear aligners and self-ligating ceramic brackets for faster, gentler tooth movement.',
    duration: '45 mins consult',
    startingPrice: '$179',
    comfortLevel: 'Low-friction gentle force technology',
    benefits: [
      '3D predicted smile outcome simulation',
      'Fewer clinic checkups with remote tracking',
      'Bite balance & facial symmetry optimization',
    ],
    icon: 'smile',
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    subtitle: 'Biocompatible titanium & zirconia restorations',
    description:
      'Computer-guided keyhole implant placement offering permanent, lifelike tooth replacement with exceptional stability and rapid healing.',
    duration: '60–90 mins',
    startingPrice: '$349',
    comfortLevel: '3D-guided sedation & micro-incision care',
    benefits: [
      'CBCT 3D bone mapping for millimeter accuracy',
      'Biocompatible Swiss-grade implant fixtures',
      'Natural chewing strength and gum aesthetics',
    ],
    icon: 'shield',
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    subtitle: 'Clinical LED brightening up to 8 shades lighter',
    description:
      'Enamel-safe medical-grade whitening paired with desensitizing mineral serum for an immediately brighter, camera-ready smile in one visit.',
    duration: '45 mins',
    startingPrice: '$119',
    comfortLevel: 'Sensitivity-free hydroxyapatite protection',
    benefits: [
      'Visible brightening of up to 6–8 shades',
      'Zero thermal irritation with cool-spectrum LED',
      'Includes custom post-treatment mineral serum',
    ],
    icon: 'sun',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic Care',
    price: '$49',
    unit: '/ Visit',
    featured: false,
    serviceId: 'general',
    summary: 'Digital exam, X-ray scan & gentle polish',
    features: [
      '3D digital oral scan',
      'Ultrasonic hygiene scaling',
      'Enamel polish & plan',
    ],
  },
  {
    id: 'braces',
    name: 'Braces',
    price: '$179',
    unit: '/ Month',
    featured: true,
    badge: 'Most Popular',
    serviceId: 'orthodontics',
    summary: '3D alignment plan & monthly specialist care',
    features: [
      '3D smile simulation',
      'Clear or ceramic options',
      'Monthly ortho checkups',
    ],
  },
  {
    id: 'cosmetic',
    name: 'Cosmetic Care',
    price: '$199',
    unit: '/ Tooth',
    featured: false,
    serviceId: 'cosmetic',
    summary: 'Smile design, bonding & porcelain veneers',
    features: [
      'Digital Smile Design',
      'Swiss porcelain shade test',
      'Custom mock-up preview',
    ],
  },
  {
    id: 'whitening',
    name: 'LED Whitening',
    price: '$119',
    unit: '/ Session',
    featured: false,
    badge: '45 Mins',
    serviceId: 'whitening',
    summary: 'Up to 8 shades brighter with zero sensitivity',
    features: [
      'Cool-spectrum LED boost',
      'Desensitizing mineral gel',
      'Take-home care serum',
    ],
  },
  {
    id: 'implants',
    name: 'Dental Implants',
    price: '$349',
    unit: '/ Implant',
    featured: false,
    serviceId: 'implants',
    summary: '3D keyhole precision & Swiss titanium care',
    features: [
      'CBCT 3D bone mapping',
      'Biocompatible Swiss post',
      'Painless guided healing',
    ],
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-01',
    caseNumber: '01',
    serviceId: 'general',
    serviceLabel: 'General Dentistry',
    title: 'Molar Cavity Removal & White Filling',
    duration: '40 Mins',
    beforeNote: 'Deep dark molar caries decay in center cusps',
    afterNote: 'Cleanly disinfected & tooth-matched composite filling',
    beforePhotoKey: 'beforeDecayedMolar',
    afterPhotoKey: 'afterCleanMolar',
  },
  {
    id: 'case-02',
    caseNumber: '02',
    serviceId: 'general',
    serviceLabel: 'General Dentistry',
    title: 'Ultrasonic Tartar & Plaque Detox',
    duration: '35 Mins',
    beforeNote: 'Heavy calculus buildup & gumline staining',
    afterNote: 'Spotless enamel & calm, healthy pink gums',
    beforePhotoKey: 'beforeTartarSame',
    afterPhotoKey: 'afterBrightSmile',
  },
  {
    id: 'case-03',
    caseNumber: '03',
    serviceId: 'cosmetic',
    serviceLabel: 'Cosmetic Dentistry',
    title: 'Broken Front Tooth Reconstruction',
    duration: '1 Visit',
    beforeNote: 'Jagged fractured edge on upper central incisor',
    afterNote: 'Seamless biomimetic bonding restoring full tooth shape',
    beforePhotoKey: 'beforeChippedSame',
    afterPhotoKey: 'afterPerfectArch',
  },
  {
    id: 'case-04',
    caseNumber: '04',
    serviceId: 'cosmetic',
    serviceLabel: 'Cosmetic Dentistry',
    title: 'Swiss Porcelain Veneers Makeover',
    duration: '2 Visits',
    beforeNote: 'Discolored, chipped & uneven front tooth edges',
    afterNote: 'Luminous custom Swiss porcelain smile harmony',
    beforePhotoKey: 'beforeVeneersSmile',
    afterPhotoKey: 'afterVeneers',
  },
  {
    id: 'case-05',
    caseNumber: '05',
    serviceId: 'orthodontics',
    serviceLabel: 'Orthodontics',
    title: 'Crowded Lateral Clear Aligners',
    duration: '6 Months',
    beforeNote: 'Overlapping crooked upper lateral & central teeth',
    afterNote: 'Balanced, straight dental arch via clear aligners',
    beforePhotoKey: 'beforeBracesCrowding',
    afterPhotoKey: 'afterVeneers',
  },
  {
    id: 'case-06',
    caseNumber: '06',
    serviceId: 'orthodontics',
    serviceLabel: 'Orthodontics',
    title: 'Spacing & Gap Correction Braces',
    duration: '8 Months',
    beforeNote: 'Wide gaps across four upper front teeth',
    afterNote: 'Closed, evenly aligned smile with symmetric bite',
    beforePhotoKey: 'beforeOrthoSpacing',
    afterPhotoKey: 'afterImplantCrown',
  },
  {
    id: 'case-07',
    caseNumber: '07',
    serviceId: 'implants',
    serviceLabel: 'Dental Implants',
    title: 'Single Missing Tooth Zirconia Implant',
    duration: 'Guided Care',
    beforeNote: 'Visible empty space from missing lateral incisor',
    afterNote: 'Permanent titanium implant & lifelike ceramic tooth',
    beforePhotoKey: 'beforeMissingTooth',
    afterPhotoKey: 'afterImplantCrown',
  },
  {
    id: 'case-08',
    caseNumber: '08',
    serviceId: 'implants',
    serviceLabel: 'Dental Implants',
    title: 'Damaged Molar Ceramic Crown',
    duration: '2 Visits',
    beforeNote: 'Severely cracked molar with dark tarnished amalgam',
    afterNote: 'Full-strength pure white Swiss ceramic crown',
    beforePhotoKey: 'beforeFracturedMolar',
    afterPhotoKey: 'afterCleanMolar',
  },
  {
    id: 'case-09',
    caseNumber: '09',
    serviceId: 'whitening',
    serviceLabel: 'Teeth Whitening',
    title: 'LED 8-Shade Deep Stain Whitening',
    duration: '45 Mins',
    beforeNote: 'Deep yellowing & tea staining across upper/lower teeth',
    afterNote: 'Bright, natural BL3 white shade with zero sensitivity',
    beforePhotoKey: 'beforeYellowSame',
    afterPhotoKey: 'afterBrightSmile',
  },
  {
    id: 'case-10',
    caseNumber: '10',
    serviceId: 'whitening',
    serviceLabel: 'Teeth Whitening',
    title: 'Coffee Stain Enamel Brightening',
    duration: '1 Session',
    beforeNote: 'Dark amber surface spots & dull enamel tone',
    afterNote: 'Radiant, uniform gloss with mineral enamel shield',
    beforePhotoKey: 'beforeDullStains',
    afterPhotoKey: 'afterImplantCrown',
  },
];

export const BOOKING_DATES = [
  {id: 'mon', day: 'Mon', date: '18'},
  {id: 'tue', day: 'Tue', date: '19'},
  {id: 'wed', day: 'Wed', date: '20'},
  {id: 'thu', day: 'Thu', date: '21'},
  {id: 'sat', day: 'Sat', date: '23'},
];

export const BOOKING_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '04:00 PM',
  '06:15 PM',
];

export interface Specialist {
  id: string;
  name: string;
  role: string;
  serviceId: ServicePhotoKey;
  experience: string;
  education: string;
  languages: string;
  bio: string;
  imagePath: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  treatment: string;
  serviceId: ServicePhotoKey;
  quote: string;
  rating: number;
  photoKey: 'sarah' | 'layla' | 'omar';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featured: boolean;
}

export const SPECIALISTS: Specialist[] = [
  {
    id: 'sarah',
    name: 'Dr. Sarah Mitchell',
    role: 'Dentist',
    serviceId: 'general',
    experience: '11 Years',
    education: 'DDS, University of Manchester',
    languages: 'English, Arabic',
    bio: 'Leads preventive and restorative diagnostics at SmileAura with a gentle, anxiety-free approach tailored to nervous patients.',
    imagePath: 'sarah',
  },
  {
    id: 'david',
    name: 'Dr. David Thompson',
    role: 'Orthodontist',
    serviceId: 'orthodontics',
    experience: '14 Years',
    education: 'MSc Orthodontics, King’s College London',
    languages: 'English, French',
    bio: 'Specialist in digital clear aligners and self-ligating ceramic braces, crafting balanced bites and harmonious facial profiles.',
    imagePath: 'david',
  },
  {
    id: 'emma',
    name: 'Dr. Emma Wilson',
    role: 'Cosmetic Dentist',
    serviceId: 'cosmetic',
    experience: '9 Years',
    education: 'DMD Aesthetic Dentistry, Geneva',
    languages: 'English, German',
    bio: 'Architects bespoke Swiss porcelain veneers and natural smile makeovers using 3D Digital Smile Design simulations.',
    imagePath: 'emma',
  },
  {
    id: 'james',
    name: 'Dr. James Clark',
    role: 'Implant Specialist',
    serviceId: 'implants',
    experience: '13 Years',
    education: 'Fellowship in Implantology, Zurich',
    languages: 'English, Spanish',
    bio: 'Performs computer-guided keyhole dental implant placements with millimeter CBCT precision and rapid healing protocols.',
    imagePath: 'james',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah-m',
    author: 'Sarah M.',
    treatment: 'Porcelain Veneers',
    serviceId: 'cosmetic',
    quote:
      '“The best dental clinic! Professional staff and amazing results.”',
    rating: 5,
    photoKey: 'sarah',
  },
  {
    id: 'layla-k',
    author: 'Layla K.',
    treatment: 'Clear Aligners',
    serviceId: 'orthodontics',
    quote:
      '“Zero pain, spotless suites, and my teeth alignment finished two months ahead of schedule.”',
    rating: 5,
    photoKey: 'layla',
  },
  {
    id: 'omar-h',
    author: 'Omar H.',
    treatment: 'Teeth Whitening',
    serviceId: 'whitening',
    quote:
      '“Walked out in 45 minutes with a visibly brighter smile and zero sensitivity afterward.”',
    rating: 5,
    photoKey: 'omar',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'safe',
    question: 'Is the treatment safe?',
    answer:
      'Yes. Every procedure follows Swiss sterilization standards and uses biocompatible, FDA- and CE-approved materials with low-radiation digital diagnostics.',
    featured: true,
  },
  {
    id: 'duration',
    question: 'How long do the results last?',
    answer:
      'Porcelain veneers and implants last 15+ years with routine care, while clinical LED whitening stays bright for 12–24 months depending on daily habits.',
    featured: true,
  },
  {
    id: 'recovery',
    question: 'What is the recovery time?',
    answer:
      'Most cosmetic and hygiene visits require zero downtime—you can dine and return to work the same day. Guided implants settle comfortably within 48 hours.',
    featured: true,
  },
  {
    id: 'painless',
    question: 'Do you offer painless sedation options?',
    answer:
      'Yes. We use topical numbing gels, warmed gentle anesthetics, and optional conscious relaxation for completely stress-free visits.',
    featured: false,
  },
  {
    id: 'preview',
    question: 'Can I preview my smile before treatment?',
    answer:
      'Every cosmetic and orthodontic plan includes a 3D Digital Smile Design scan so you can preview your future smile before we begin.',
    featured: false,
  },
  {
    id: 'plans',
    question: 'Are flexible payment plans available?',
    answer:
      'Yes. Orthodontic and smile makeover packages can be split into interest-free monthly installments arranged right at our reception.',
    featured: false,
  },
];
