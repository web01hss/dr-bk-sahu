export type TreatmentCategory = 'all' | 'restorative' | 'preventive' | 'orthodontic';

export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  accentHex: string;
  description: string;
  whatsappPrompt: string;
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  sourceLabel: string;
  objectPosition?: string;
  isUserUploaded?: boolean;
}

export interface ClinicHoursRow {
  days: string;
  time: string;
  note?: string;
}

export interface CarePromiseItem {
  id: string;
  number: string;
  title: string;
  detail: string;
  colorClass: string;
}

export interface CareConcernItem {
  id: string;
  label: string;
  recommendedTreatment: string;
  summary: string;
  steps: string[];
  prepTip: string;
  whatsappMessage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type PaymentModeId = 'cash' | 'upi' | 'card' | 'bank-transfer';

export interface PaymentOption {
  id: PaymentModeId;
  label: string;
  shortLabel: string;
  details: string;
  availabilityNote: string;
  accentClass: string;
}

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: 'cash',
    label: 'Cash at Clinic',
    shortLabel: 'Cash',
    details:
      'Pay the ₹300 consultation fee or procedure balance directly at the Bankashi reception desk after your visit.',
    availabilityNote: 'Available daily at desk',
    accentClass: 'bg-[#ECFDF5] text-[#059669]',
  },
  {
    id: 'upi',
    label: 'UPI (GPay / PhonePe / Paytm)',
    shortLabel: 'UPI',
    details:
      'Instant digital payment using Google Pay, PhonePe, Paytm, or BHIM. Request the verified clinic QR code at reception or on WhatsApp.',
    availabilityNote: 'Confirm QR before paying',
    accentClass: 'bg-[#F0FDFA] text-[#0F766E]',
  },
  {
    id: 'card',
    label: 'Debit / Credit Card',
    shortLabel: 'Card',
    details:
      'Pay for consultations, root canals, crowns, or orthodontic plans using standard bank cards—confirm desk POS availability before arrival.',
    availabilityNote: 'Confirm availability on call',
    accentClass: 'bg-[#FFFBEB] text-[#B45309]',
  },
  {
    id: 'bank-transfer',
    label: 'Bank Transfer (NEFT / IMPS)',
    shortLabel: 'Bank Transfer',
    details:
      'Convenient for larger planned treatments such as braces or multiple crowns after receiving official account details from the clinic.',
    availabilityNote: 'For planned procedures',
    accentClass: 'bg-[#E2E8F0] text-[#0B1F2E]',
  },
];

export const CLINIC_PROFILE = {
  shortName: 'Dr. B.K. Sahu',
  fullName: 'Dr. B.K. Sahu Dental Clinic',
  practitioner: 'Dr. B.K. Sahu',
  qualification: 'BDS · Dental Surgeon',
  experience: '13+ Years',
  rating: '4.8 / 5',
  ratingCount: '500+ public ratings',
  consultationFee: '₹300',
  phoneDisplay: '+91 92386 87226',
  phoneHref: 'tel:+919238687226',
  whatsappNumber: '919238687226',
  addressLine1: 'By-Pass Road (State Highway 9), Opposite HDFC Bank',
  addressLine2: 'Bankashi / Charampa, Bhadrak, Odisha — 756100',
  landmark: 'Opposite HDFC Bank, Bankashi Bypass',
  cityState: 'Bhadrak, Odisha',
  heroSmileImage: '/assets/aistudio/unnamed__1__2cb99a81.webp',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr.+B.K.+Sahu+Dental+Clinic+Opposite+HDFC+Bank+Bankashi+Bhadrak+Odisha+756100',
  appleMapsUrl:
    'https://maps.apple.com/?q=Dr.+B.K.+Sahu+Dental+Clinic,+Bankashi,+By+Pass+Road,+Bhadrak,+Odisha+756100',
  justdialGalleryUrl:
    'https://www.justdial.com/Bhadrak/Dr-B-K-Sahu-Bankashi/999P6784-6784-190126161328-M6B6_BZDET',
  justdialSearchUrl:
    'https://www.justdial.com/Bhadrak/Dr-B-K-Sahu-Bankashi/999P6784-6784-190126161328-M6B6_BZDET',
  sources: ['Google Maps', 'Apple Maps', 'Justdial', 'Careipro', 'Medisage', 'Magicpin'],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_PROFILE.whatsappNumber}?text=${encoded}`;
}

export const KEY_FACTS = [
  { label: 'Clinical Practice', value: '13+ Years', detail: 'Dental surgery in Bhadrak' },
  { label: 'Directory Rating', value: '4.8 / 5', detail: 'Across 500+ public ratings' },
  { label: 'Consultation Fee', value: '₹300', detail: 'Standard visit, subject to change' },
  { label: 'Open Daily', value: '7 Days', detail: 'Mon–Sat afternoons · Sun morning' },
] as const;

export const CARE_PROMISES: CarePromiseItem[] = [
  {
    id: 'hygiene',
    number: '01',
    title: 'Sterilized & Safe Setup',
    detail:
      'Every clinical visit follows tidy instrument preparation and clean operatory standards appreciated by local families.',
    colorClass: 'text-[#0F766E] bg-[#CCFBF1]',
  },
  {
    id: 'clarity',
    number: '02',
    title: 'Clear Explanation First',
    detail:
      'Understand the exact cause of pain, available treatment options, and expected visits before any procedure begins.',
    colorClass: 'text-[#B45309] bg-[#FEF3C7]',
  },
  {
    id: 'comfort',
    number: '03',
    title: 'Calm, Patient-Led Care',
    detail:
      'A friendly, unhurried approach designed to put anxious patients, children, and seniors at ease during every check-up.',
    colorClass: 'text-[#C2410C] bg-[#FFEDD5]',
  },
  {
    id: 'access',
    number: '04',
    title: 'Easy Bypass Location',
    detail:
      'Conveniently situated on State Highway 9 right opposite HDFC Bank in Bankashi, with quick WhatsApp and phone reachability.',
    colorClass: 'text-[#0B1F2E] bg-[#E2E8F0]',
  },
];

export const CARE_CONCERNS: CareConcernItem[] = [
  {
    id: 'tooth-pain',
    label: 'Tooth Pain',
    recommendedTreatment: 'Root Canal Treatment (RCT) & Relief',
    summary:
      'Persistent throbbing pain, deep sensitivity to hot or cold, or swelling around one tooth often signals nerve irritation that can be treated cleanly to save the natural tooth.',
    steps: [
      'Clinical examination to locate the exact affected tooth',
      'Clear explanation of RCT versus filling or extraction options',
      'Staged comfort-focused treatment and crown guidance',
    ],
    prepTip: 'Avoid chewing hard foods on the painful side and bring any prior dental X-rays if available.',
    whatsappMessage:
      'Hello Dr. B.K. Sahu Dental Clinic, I am experiencing tooth pain and would like to book an examination.',
  },
  {
    id: 'bleeding-gums',
    label: 'Bleeding Gums',
    recommendedTreatment: 'Gum Care & Professional Scaling',
    summary:
      'Bleeding while brushing, swollen gums, or lingering bad breath are early signs of plaque buildup and gum inflammation that respond well to timely care.',
    steps: [
      'Periodontal check of gum pockets and plaque buildup',
      'Gentle ultrasonic scaling and stain polishing',
      'Daily brushing and rinse routine tailored to your gums',
    ],
    prepTip: 'Mention any blood-thinning medications or diabetes history during check-in.',
    whatsappMessage:
      'Hello Dr. B.K. Sahu Dental Clinic, I would like to consult regarding bleeding gums and cleaning.',
  },
  {
    id: 'alignment',
    label: 'Braces & Gaps',
    recommendedTreatment: 'Orthodontic Care & Alignment',
    summary:
      'Crowded teeth, spacing, or bite alignment issues can be corrected progressively through structured orthodontic planning for teens and adults.',
    steps: [
      'Dental arch assessment and alignment evaluation',
      'Discussion of brace options, duration, and visit schedule',
      'Periodic adjustment visits until final retention',
    ],
    prepTip: 'Ask upfront about the complete treatment timeline and monthly adjustment schedule.',
    whatsappMessage:
      'Hello Dr. B.K. Sahu Dental Clinic, I would like to ask about orthodontic braces and alignment consultation.',
  },
  {
    id: 'missing-tooth',
    label: 'Missing Tooth',
    recommendedTreatment: 'Crowns, Bridges & Dentures',
    summary:
      'Replacing missing teeth helps restore comfortable chewing, protect neighboring teeth from shifting, and keep your natural smile balanced.',
    steps: [
      'Assessment of surrounding teeth and gum support',
      'Comparison of fixed bridges, crowns, or removable dentures',
      'Custom measurement, fitting, and bite comfort adjustment',
    ],
    prepTip: 'Ask about material durability and maintenance care before finalizing your choice.',
    whatsappMessage:
      'Hello Dr. B.K. Sahu Dental Clinic, I would like information on replacing a missing tooth (crown/bridge/denture).',
  },
  {
    id: 'routine-checkup',
    label: 'Cleaning & Check-Up',
    recommendedTreatment: 'Preventive Scaling & Cavity Check',
    summary:
      'A routine six-month check-up catches small cavities early, removes stubborn tartar, and keeps enamel strong before painful problems develop.',
    steps: [
      'Full-mouth screening for decay, wear, and gum health',
      'Scaling and polishing for a clean, fresh finish',
      'Simple preventive tips for everyday home care',
    ],
    prepTip: 'Morning Sunday sessions or weekday afternoons are ideal for quick routine visits.',
    whatsappMessage:
      'Hello Dr. B.K. Sahu Dental Clinic, I would like to schedule a routine dental check-up and scaling.',
  },
];

export const CLINIC_HOURS: ClinicHoursRow[] = [
  {
    days: 'Monday – Saturday',
    time: '12:00 PM – 6:00 PM',
    note: 'Select listings note morning hours starting 8:00 AM; confirm via WhatsApp or phone.',
  },
  {
    days: 'Sunday',
    time: '9:00 AM – 1:00 PM',
    note: 'Morning consultation session',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'rct',
    number: '01',
    title: 'Root Canal Treatment (RCT)',
    category: 'restorative',
    categoryLabel: 'Restorative',
    accentHex: '#0F766E',
    description:
      'Endodontic treatment to relieve deep tooth pain, remove infected pulp tissue, and preserve the natural tooth structure.',
    whatsappPrompt: 'Hello, I would like to ask about Root Canal Treatment (RCT) at Dr. B.K. Sahu Dental Clinic.',
    featured: true,
  },
  {
    id: 'orthodontics',
    number: '02',
    title: 'Orthodontic Care & Braces',
    category: 'orthodontic',
    categoryLabel: 'Orthodontic',
    accentHex: '#B45309',
    description:
      'Alignment planning with braces and orthodontic appliances to correct crowding, gaps, and bite alignment over structured follow-up visits.',
    whatsappPrompt: 'Hello, I would like to inquire about braces and orthodontic consultation.',
    featured: true,
  },
  {
    id: 'gum-care',
    number: '03',
    title: 'Gum Disease & Bleeding Gums',
    category: 'preventive',
    categoryLabel: 'Preventive',
    accentHex: '#047857',
    description:
      'Focused periodontal assessment and treatment for bleeding gums, inflammation, sensitivity, and ongoing oral tissue health.',
    whatsappPrompt: 'Hello, I would like to book a consultation for gum care and bleeding gums.',
  },
  {
    id: 'missing-teeth',
    number: '04',
    title: 'Crowns, Dentures & Missing Teeth',
    category: 'restorative',
    categoryLabel: 'Restorative',
    accentHex: '#C2410C',
    description:
      'Functional replacement of missing or damaged teeth using crowns, bridges, and tailored dentures for comfortable chewing.',
    whatsappPrompt: 'Hello, I would like to inquire about crowns, bridges, or dentures.',
  },
  {
    id: 'fillings-scaling',
    number: '05',
    title: 'Fillings, Cavities & Scaling',
    category: 'preventive',
    categoryLabel: 'Preventive',
    accentHex: '#0F766E',
    description:
      'Routine plaque scaling, stain removal, and durable cavity restorations to prevent decay from advancing deeper.',
    whatsappPrompt: 'Hello, I would like to book a cavity filling or teeth scaling appointment.',
  },
  {
    id: 'extraction',
    number: '06',
    title: 'Tooth Extraction & General Consults',
    category: 'restorative',
    categoryLabel: 'Restorative',
    accentHex: '#334155',
    description:
      'Safe extractions when a tooth cannot be restored, along with diagnostic examinations and preventive oral care guidance.',
    whatsappPrompt: 'Hello, I would like to schedule a dental consultation or ask about tooth extraction.',
  },
];

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'doctor-consultation',
    src: '/assets/aistudio/unnamed__1__2cb99a81.webp',
    title: 'Dr. B.K. Sahu in Consultation',
    caption:
      'Dr. B.K. Sahu reviewing patient records and dental X-ray imagery inside the consultation chamber in Bankashi, Bhadrak.',
    sourceLabel: 'Consultation chamber',
    objectPosition: 'object-top',
  },
  {
    id: 'clinic-reception',
    src: '/assets/aistudio/unnamed__2__acac7a95.webp',
    title: 'Clinic Waiting Area & Reception',
    caption:
      'Waiting lounge and front appointment desk displaying contact number 9238687226 and Odia & English clinic guidance signage.',
    sourceLabel: 'Reception & lobby',
    objectPosition: 'object-center',
  },
  {
    id: 'orthodontic-braces',
    src: '/assets/aistudio/unnamed__3__05a53644.webp',
    title: 'Orthodontic Braces Care',
    caption:
      'In-clinic orthodontic alignment case featuring fixed metal braces fitted for progressive tooth straightening.',
    sourceLabel: 'Orthodontic case',
    objectPosition: 'object-center',
  },
  {
    id: 'endodontic-rct',
    src: '/assets/aistudio/unnamed_ac4bb9f8.webp',
    title: 'Root Canal Treatment (RCT) Case',
    caption:
      'Active multi-tooth endodontic procedure demonstrating gutta-percha master cone placement prior to final canal sealing.',
    sourceLabel: 'Clinical RCT case',
    objectPosition: 'object-center',
  },
];

export const REVIEW_HIGHLIGHTS = {
  positive: [
    {
      title: 'Accessible Bypass location',
      detail:
        'Patients repeatedly highlight how easy it is to reach the clinic on Bankashi By-Pass Road, directly opposite HDFC Bank.',
    },
    {
      title: 'Clean, well-kept setup',
      detail:
        'Reviews frequently describe the clinic interior as neat, orderly, and equipped for standard dental and orthodontic procedures.',
    },
    {
      title: 'Calm, approachable doctor',
      detail:
        'Dr. B.K. Sahu is widely noted for being friendly, patient, and clear during consultations, root canals, and smile care.',
    },
    {
      title: 'Broad everyday treatments',
      detail:
        'Families appreciate having cavity fillings, gum care, extractions, braces, and denture replacements available under one roof.',
    },
  ],
  considerations: [
    {
      title: 'Confirm timings before travel',
      detail:
        'Public directories list slight variations between afternoon (12 PM – 6 PM) and earlier morning shifts; messaging on WhatsApp or calling ahead avoids waiting.',
    },
    {
      title: 'Front-desk phone inquiries',
      detail:
        'A small share of reviewers mention brusque phone interactions when booking appointments during busy hours.',
    },
    {
      title: 'Clarify treatment costs upfront',
      detail:
        'While routine consultations are listed near ₹300, confirm full procedure estimates for RCT, crowns, or braces before beginning.',
    },
  ],
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'where',
    question: 'Where is Dr. B.K. Sahu Dental Clinic located?',
    answer:
      'The clinic is situated on By-Pass Road (State Highway 9) in Bankashi / Charampa, Bhadrak, Odisha — 756100, directly opposite HDFC Bank.',
  },
  {
    id: 'hours',
    question: 'What are the consultation timings, including Sundays?',
    answer:
      'Listed hours are Monday to Saturday from 12:00 PM to 6:00 PM, and Sunday from 9:00 AM to 1:00 PM. Because some local directories mention morning shifts starting at 8:00 AM on weekdays, please message on WhatsApp or call +91 92386 87226 before travelling.',
  },
  {
    id: 'fee',
    question: 'What is the approximate consultation fee?',
    answer:
      'The standard consultation fee listed in public medical directories is around ₹300. Procedure costs for root canal treatment, crowns, fillings, or braces vary by case—confirm the estimate directly at the clinic.',
  },
  {
    id: 'whatsapp',
    question: 'How can I book or confirm a slot on WhatsApp?',
    answer:
      'Use any "WhatsApp" button on this page or the Visit Request form at the bottom. Your chosen treatment, preferred day, and contact details are formatted into a ready-to-send message to +91 92386 87226.',
  },
  {
    id: 'photos',
    question: 'Where can I view more clinic photos on Google, Justdial, and Apple Maps?',
    answer:
      'In addition to the real clinic, consultation, braces, and root canal photos displayed in the Gallery above, click "Google Maps Photos", "Justdial Gallery", or "Apple Maps" to browse additional listing photos.',
  },
];
