import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Clock,
  IndianRupee,
  MessageCircle,
} from 'lucide-react';
import {
  CLINIC_HOURS,
  CLINIC_PROFILE,
  PAYMENT_OPTIONS,
  TREATMENTS,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { supabase } from '../lib/supabase';

interface SavedAppointment {
  name: string;
  phone: string;
  preferredDay: string;
  treatment: string;
  paymentMode: string;
  notes: string;
  submittedAt: string;
  syncState?: 'saved' | 'local-only';
}

const REQUEST_STORAGE_KEY = 'bk_sahu_visit_request_v1';

function buildAppointmentWhatsAppMessage(record: {
  name: string;
  phone: string;
  preferredDay: string;
  treatment: string;
  paymentMode: string;
  notes: string;
}): string {
  const lines = [
    'Hello Dr. B.K. Sahu Dental Clinic,',
    'I would like to request an appointment:',
    record.name ? `Name: ${record.name}` : '',
    record.phone ? `Phone: ${record.phone}` : '',
    `Preferred Day: ${record.preferredDay}`,
    `Treatment: ${record.treatment}`,
    `Preferred Payment Mode: ${record.paymentMode}`,
    record.notes ? `Notes: ${record.notes}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

export function AppointmentSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('Monday');
  const [treatment, setTreatment] = useState('General Consultation');
  const [paymentMode, setPaymentMode] = useState<string>(PAYMENT_OPTIONS[0].label);
  const [notes, setNotes] = useState('');
  const [reviewedDetails, setReviewedDetails] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [savedRequest, setSavedRequest] = useState<SavedAppointment | null>(() => {
    try {
      const raw = window.localStorage.getItem(REQUEST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedAppointment) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!copiedPhone) return;
    const timer = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedPhone]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_PROFILE.phoneDisplay);
      setCopiedPhone(true);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!reviewedDetails) {
      setError('Please confirm that you reviewed the clinic details above before saving.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    let syncState: 'saved' | 'local-only' = 'local-only';
    if (supabase) {
      try {
        const { error: insertError } = await supabase.from('appointments').insert({
          patient_name: trimmedName,
          phone: phone.trim(),
          preferred_day: preferredDay,
          treatment,
          payment_mode: paymentMode,
          notes: notes.trim(),
          status: 'requested',
        });
        if (!insertError) {
          syncState = 'saved';
        }
      } catch {
        syncState = 'local-only';
      }
    }

    const record: SavedAppointment = {
      name: trimmedName,
      phone: phone.trim(),
      preferredDay,
      treatment,
      paymentMode,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      syncState,
    };
    setSavedRequest(record);
    setIsSubmitting(false);
    try {
      window.localStorage.setItem(REQUEST_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleReset = () => {
    setSavedRequest(null);
    setName('');
    setPhone('');
    setNotes('');
    try {
      window.localStorage.removeItem(REQUEST_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const liveWhatsAppUrl = buildWhatsAppUrl(
    buildAppointmentWhatsAppMessage({
      name: name.trim(),
      phone: phone.trim(),
      preferredDay,
      treatment,
      paymentMode,
      notes: notes.trim(),
    })
  );

  return (
    <section
      id="visit"
      className="py-20 md:py-24 border-t border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#0F766E]">Visit & Booking</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
            Book on WhatsApp or Visit the Clinic
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Located on State Highway 9 (By-Pass Road) in Bankashi, directly opposite HDFC Bank.
            Send your appointment details via WhatsApp, call directly, or open turn-by-turn
            directions in Google Maps or Apple Maps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Directory Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="pb-6 border-b border-slate-200">
              <div className="flex items-start gap-3.5">
                <span className="p-2 rounded-md bg-[#F0FDFA] text-[#0F766E] shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">Address</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700">
                    {CLINIC_PROFILE.addressLine1}
                    <br />
                    {CLINIC_PROFILE.addressLine2}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={CLINIC_PROFILE.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Google Maps
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                    <a
                      href={CLINIC_PROFILE.appleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Apple Maps
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-6 border-b border-slate-200">
              <div className="flex items-start gap-3.5">
                <span className="p-2 rounded-md bg-[#ECFDF5] text-[#059669] shrink-0">
                  <Phone className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-slate-900">Phone & WhatsApp</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={CLINIC_PROFILE.phoneHref}
                      className="text-lg font-semibold text-slate-900 hover:text-[#0F766E] tabular-nums"
                    >
                      {CLINIC_PROFILE.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#059669]" strokeWidth={2} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        'Hello Dr. B.K. Sahu Dental Clinic, I would like to confirm today’s timings and book a visit.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                      Message on WhatsApp
                    </a>
                    <a
                      href={CLINIC_PROFILE.phoneHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                    >
                      Call Directly
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-6 border-b border-slate-200">
              <div className="flex items-start gap-3.5">
                <span className="p-2 rounded-md bg-[#FFFBEB] text-[#B45309] shrink-0">
                  <Clock className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-slate-900">Clinic Hours</h3>
                  <dl className="mt-3 divide-y divide-slate-100">
                    {CLINIC_HOURS.map((row) => (
                      <div key={row.days} className="py-2.5 first:pt-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                          <dt className="font-medium text-slate-800">{row.days}</dt>
                          <dd className="text-slate-900 tabular-nums font-semibold">
                            {row.time}
                          </dd>
                        </div>
                        {row.note && (
                          <p className="mt-1 text-xs text-slate-500">{row.note}</p>
                        )}
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="p-2 rounded-md bg-[#FFEDD5] text-[#C2410C] shrink-0">
                <IndianRupee className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-lg font-medium text-slate-900">Consultation Fee</h3>
                <p className="mt-1 text-[15px] text-slate-700 tabular-nums">
                  {CLINIC_PROFILE.consultationFee} standard consultation (approximate; confirm
                  procedure fees directly at the clinic).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Appointment Request Form with WhatsApp handoff */}
          <div className="lg:col-span-6 border border-slate-200 rounded-xl bg-[#FBF9F4] p-6 md:p-8">
            <h3 className="text-xl font-medium text-slate-900">
              Send Appointment Details
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Fill in your visit details to save a local copy and open a ready-to-send WhatsApp
              message to <span className="tabular-nums font-medium">{CLINIC_PROFILE.phoneDisplay}</span>.
            </p>

            {savedRequest ? (
              <div className="mt-6 space-y-5">
                <div className="p-5 bg-white border border-slate-200 rounded-lg space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#059669]">
                    <Check className="w-4 h-4" strokeWidth={2} />
                    {savedRequest.syncState === 'saved'
                      ? `Appointment request saved to clinic database (${savedRequest.submittedAt})`
                      : `Visit details ready (${savedRequest.submittedAt})`}
                  </div>
                  {savedRequest.syncState === 'local-only' && (
                    <p className="text-xs text-slate-500">
                      Saved in your browser. Click <strong>Send via WhatsApp</strong> below to
                      deliver your request directly to the clinic.
                    </p>
                  )}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2 border-t border-slate-100">
                    <div>
                      <dt className="text-xs text-slate-500">Patient Name</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {savedRequest.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Phone</dt>
                      <dd className="font-medium text-slate-900 mt-0.5 tabular-nums">
                        {savedRequest.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Day</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {savedRequest.preferredDay}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Treatment</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {savedRequest.treatment}
                      </dd>
                    </div>
                    {savedRequest.paymentMode && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-slate-500">Preferred Payment Mode</dt>
                        <dd className="font-medium text-slate-900 mt-0.5">
                          {savedRequest.paymentMode}
                        </dd>
                      </div>
                    )}
                    {savedRequest.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-slate-500">Notes</dt>
                        <dd className="text-slate-700 mt-0.5">{savedRequest.notes}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(buildAppointmentWhatsAppMessage(savedRequest))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                    Send via WhatsApp
                  </a>
                  <a
                    href={CLINIC_PROFILE.phoneHref}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#0B1F2E] hover:bg-[#132f44] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    Call Clinic
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md tabular-nums focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="preferred-day"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Preferred Day
                    </label>
                    <select
                      id="preferred-day"
                      value={preferredDay}
                      onChange={(event) => setPreferredDay(event.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                    >
                      {[
                        'Monday',
                        'Tuesday',
                        'Wednesday',
                        'Thursday',
                        'Friday',
                        'Saturday',
                        'Sunday (Morning)',
                      ].map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="treatment-interest"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Treatment
                    </label>
                    <select
                      id="treatment-interest"
                      value={treatment}
                      onChange={(event) => setTreatment(event.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                    >
                      <option value="General Consultation">General Consultation</option>
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="payment-mode"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Preferred Payment Mode
                  </label>
                  <select
                    id="payment-mode"
                    value={paymentMode}
                    onChange={(event) => setPaymentMode(event.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                  >
                    {PAYMENT_OPTIONS.map((option) => (
                      <option key={option.id} value={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Brief Symptoms or Questions
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Optional note (e.g., tooth pain, cleaning, braces check-up)"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md resize-y focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reviewedDetails}
                    onChange={(event) => setReviewedDetails(event.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
                  />
                  <span>
                    I understand the clinic timings, landmark opposite HDFC Bank, and approx.{' '}
                    <span className="tabular-nums font-medium">
                      {CLINIC_PROFILE.consultationFee}
                    </span>{' '}
                    consultation fee, and that my details stay private.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-sm text-rose-700 font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#0B1F2E] hover:bg-[#132f44] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F2E]"
                  >
                    {isSubmitting ? 'Saving...' : 'Save Visit Request'}
                  </button>
                  <a
                    href={liveWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                    Send on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
