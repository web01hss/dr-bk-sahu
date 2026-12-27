import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
} from 'lucide-react';
import {
  CARE_PROMISES,
  CLINIC_PROFILE,
  KEY_FACTS,
  REVIEW_HIGHLIGHTS,
  TREATMENTS,
  buildWhatsAppUrl,
  type TreatmentCategory,
} from './data/clinicData';
import { ClinicImage } from './components/ClinicImage';
import { CareGuideSection } from './components/CareGuideSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { PaymentSection } from './components/PaymentSection';
import { BeforeYouBookSection } from './components/BeforeYouBookSection';
import { AppointmentSection } from './components/AppointmentSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';

const FILTER_OPTIONS: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'restorative', label: 'Restorative' },
  { id: 'preventive', label: 'Preventive' },
  { id: 'orthodontic', label: 'Orthodontic' },
];

const PROMISE_ICONS = {
  hygiene: ShieldCheck,
  clarity: Stethoscope,
  comfort: HeartHandshake,
  access: MapPin,
} as const;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<TreatmentCategory>('all');

  const visibleTreatments =
    selectedCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg md:text-xl font-medium tracking-tight text-[#0B1F2E] whitespace-nowrap shrink-0"
          >
            {CLINIC_PROFILE.shortName}
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#care-guide"
              className="hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Care Guide
            </a>
            <a
              href="#services"
              className="hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#gallery"
              className="hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#payments"
              className="hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Payments
            </a>
            <a
              href="#visit"
              className="hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Visit
            </a>
          </nav>

          <a
            href={buildWhatsAppUrl(
              'Hello Dr. B.K. Sahu Dental Clinic, I would like to book an appointment.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
            WhatsApp
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Vibrant Deep Navy-Teal Hero Section */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-[#0B1F2E] text-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#FCD34D] tracking-[0.01em]">
                  {CLINIC_PROFILE.qualification}
                  <span className="mx-2 text-white/30" aria-hidden="true">
                    ·
                  </span>
                  {CLINIC_PROFILE.cityState}
                </p>

                <h1 className="mt-4 text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.08] font-medium tracking-tight text-white text-balance">
                  Confident smiles, gentle care in Bhadrak.
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-200 max-w-xl">
                  {CLINIC_PROFILE.fullName} brings together root canal therapy, braces, gum care,
                  crowns, and routine dental consultations on By-Pass Road, directly opposite
                  HDFC Bank in Bankashi.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Dr. B.K. Sahu Dental Clinic, I would like to inquire about an appointment in Bhadrak.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={2} />
                    Chat on WhatsApp
                  </a>
                  <a
                    href="#visit"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    Plan Your Visit
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
                  <a
                    href={CLINIC_PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-white tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#5EEAD4]" strokeWidth={1.75} />
                    {CLINIC_PROFILE.phoneDisplay}
                  </a>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{CLINIC_PROFILE.landmark}</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] aspect-[4/3] lg:aspect-auto w-full overflow-hidden rounded-xl border border-white/15 bg-[#112C40]">
                  <ClinicImage
                    src={CLINIC_PROFILE.heroSmileImage}
                    alt="Dr. B.K. Sahu consulting with a patient at the clinic in Bankashi, Bhadrak"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081722]/90 via-[#081722]/40 to-transparent p-5 pt-16">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-white">
                        Dr. B.K. Sahu · Consultation Chamber, Bankashi
                      </span>
                      <span className="text-[#FCD34D] font-semibold tabular-nums">
                        ★ {CLINIC_PROFILE.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Luminous 4-column Facts Strip */}
            <dl className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-[#99F6E4]">{fact.label}</dt>
                  <dd className="mt-1.5 font-display text-2xl md:text-3xl font-medium text-white tabular-nums">
                    {fact.value}
                  </dd>
                  <p className="mt-1 text-xs text-slate-300">{fact.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Fresh Mint Care Promises Strip */}
        <section className="py-16 md:py-20 bg-[#ECFDF5] border-b border-[#A7F3D0]">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-[#047857]">Our Care Promise</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-[#0B1F2E] text-balance">
                Thoughtful Care at Every Step
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CARE_PROMISES.map((promise) => {
                const IconComponent =
                  PROMISE_ICONS[promise.id as keyof typeof PROMISE_ICONS] ?? ShieldCheck;
                return (
                  <div
                    key={promise.id}
                    className="p-6 bg-white rounded-xl border border-[#D1FAE5] flex flex-col gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${promise.colorClass}`}
                      >
                        <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {promise.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-slate-900">
                        {promise.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {promise.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Concern-to-Treatment Care Guide */}
        <CareGuideSection />

        {/* Warm Ivory Services Section */}
        <section
          id="services"
          className="py-20 md:py-24 bg-[#FBF9F4] border-t border-[#EDE7DA]"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#B45309]">Dental Specialties</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
                  Treatments Listed at the Clinic
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  Core dental services reported across public directories including Justdial,
                  Careipro, and Medisage for Dr. B.K. Sahu in Bankashi, Bhadrak.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter treatments"
                className="flex items-center gap-1 p-1 bg-[#EFECE3] rounded-lg overflow-x-auto max-w-full shrink-0"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = selectedCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedCategory(option.id)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#0B1F2E] text-white shadow-sm'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              {visibleTreatments.map((treatment) => (
                <article
                  key={treatment.id}
                  className="lg:col-span-6 p-6 md:p-7 bg-white border border-[#E7E2D4] rounded-xl flex flex-col justify-between gap-5 transition-colors hover:border-[#0F766E]/50"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className="tabular-nums font-semibold"
                        style={{ color: treatment.accentHex }}
                      >
                        {treatment.number}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-600 font-medium">
                        {treatment.categoryLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl md:text-2xl font-medium text-slate-900">
                      {treatment.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                      {treatment.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <a
                      href={buildWhatsAppUrl(treatment.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                      Inquire on WhatsApp
                    </a>
                    <a
                      href="#visit"
                      className="text-xs font-medium text-slate-500 hover:text-slate-900"
                    >
                      Book Visit
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clinic Gallery Section */}
        <GallerySection />

        {/* Deep Navy Patient Feedback Summary */}
        <section
          id="reviews"
          className="py-20 md:py-24 bg-[#0B1F2E] text-white"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#FCD34D]">Public Directory Feedback</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-white text-balance">
                  What Patients Say Across Bhadrak Listings
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  Balanced summary compiled from public local reviews. Individual testimonials are
                  never fabricated.
                </p>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <div>
                  <div className="flex items-center gap-2">
                    <Star
                      className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]"
                      strokeWidth={1.5}
                    />
                    <span className="font-display text-3xl font-medium text-white tabular-nums">
                      {CLINIC_PROFILE.rating}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                    {CLINIC_PROFILE.ratingCount}
                  </p>
                </div>
                <a
                  href={CLINIC_PROFILE.justdialSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Live Reviews
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-7">
                <h3 className="text-xl font-medium text-[#5EEAD4] mb-5">
                  Common Strengths Noted by Patients
                </h3>
                <ul className="divide-y divide-white/15 border-t border-b border-white/15">
                  {REVIEW_HIGHLIGHTS.positive.map((item) => (
                    <li key={item.title} className="py-5">
                      <p className="text-[15px] font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-xl font-medium text-[#FCD34D] mb-5">
                  Practical Notes Before Visiting
                </h3>
                <ul className="divide-y divide-white/15 border-t border-b border-white/15">
                  {REVIEW_HIGHLIGHTS.considerations.map((item) => (
                    <li key={item.title} className="py-5">
                      <p className="text-[15px] font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive FAQ Section */}
        <FaqSection />

        {/* Payment Options & Modes */}
        <PaymentSection />

        {/* Everything Patients Should Know Before Booking */}
        <BeforeYouBookSection />

        {/* Visit, Directions & WhatsApp Booking */}
        <AppointmentSection />
      </main>

      {/* Deep Slate-Navy Footer */}
      <footer className="bg-[#081722] text-slate-300 py-12">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/15">
            <div className="max-w-md">
              <p className="font-display text-xl font-medium text-white">
                {CLINIC_PROFILE.fullName}
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {CLINIC_PROFILE.addressLine1}, {CLINIC_PROFILE.addressLine2}
              </p>
              <p className="mt-1.5 text-sm text-[#5EEAD4] tabular-nums">
                {CLINIC_PROFILE.phoneDisplay}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm md:justify-end items-start">
              <a href="#care-guide" className="hover:text-white whitespace-nowrap">
                Care Guide
              </a>
              <a href="#services" className="hover:text-white whitespace-nowrap">
                Services
              </a>
              <a href="#gallery" className="hover:text-white whitespace-nowrap">
                Gallery
              </a>
              <a href="#payments" className="hover:text-white whitespace-nowrap">
                Payments
              </a>
              <a href="#faq" className="hover:text-white whitespace-nowrap">
                FAQ
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Dr. B.K. Sahu Dental Clinic, I would like to book an appointment.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#34D399] hover:text-white whitespace-nowrap font-medium"
              >
                WhatsApp
              </a>
              <a
                href={CLINIC_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white whitespace-nowrap"
              >
                Google Maps
              </a>
              <a
                href={CLINIC_PROFILE.appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white whitespace-nowrap"
              >
                Apple Maps
              </a>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-400">
            Public directory details gathered from online listings ({CLINIC_PROFILE.sources.join(', ')}
            ). Clinic and consultation photographs shown are real photos provided for this page;
            view additional photos on Google Maps, Justdial, or Apple Maps. Please confirm current
            timings and fees directly with the clinic via phone or WhatsApp.
          </p>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Quick-Chat */}
      <WhatsAppWidget />
    </div>
  );
}
