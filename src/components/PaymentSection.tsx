import { useState } from 'react';
import {
  Banknote,
  Building2,
  CreditCard,
  IndianRupee,
  MessageCircle,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import {
  CLINIC_PROFILE,
  PAYMENT_OPTIONS,
  buildWhatsAppUrl,
  type PaymentModeId,
} from '../data/clinicData';

const MODE_ICONS = {
  cash: Banknote,
  upi: Smartphone,
  card: CreditCard,
  'bank-transfer': Building2,
} as const;

export function PaymentSection() {
  const [selectedMode, setSelectedMode] = useState<PaymentModeId>('upi');
  const current =
    PAYMENT_OPTIONS.find((item) => item.id === selectedMode) ?? PAYMENT_OPTIONS[0];

  const whatsappPaymentUrl = buildWhatsAppUrl(
    `Hello Dr. B.K. Sahu Dental Clinic, I would like to confirm if ${current.label} is accepted and ask about payment details for my visit.`
  );

  return (
    <section
      id="payments"
      className="py-20 md:py-24 bg-[#FBF9F4] border-t border-[#EDE7DA]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B45309]">Payment Options & Modes</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
              Simple, Transparent Clinic Payments
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Choose your preferred payment mode below to see helpful details and confirm
              accepted options directly with the clinic before your visit.
            </p>
          </div>

          <div className="px-5 py-3.5 bg-white border border-[#E7E2D4] rounded-lg flex items-center gap-3 shrink-0">
            <span className="p-2 rounded-md bg-[#FFFBEB] text-[#B45309]">
              <IndianRupee className="w-4 h-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs text-slate-500">Standard Consultation</p>
              <p className="font-display text-xl font-medium text-slate-900 tabular-nums leading-tight">
                {CLINIC_PROFILE.consultationFee}{' '}
                <span className="font-sans text-xs font-normal text-slate-500">
                  approx.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PAYMENT_OPTIONS.map((option) => {
            const Icon = MODE_ICONS[option.id];
            const isSelected = option.id === selectedMode;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedMode(option.id)}
                aria-pressed={isSelected}
                className={`p-6 rounded-xl border text-left transition-colors cursor-pointer flex flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isSelected
                    ? 'bg-white border-[#0F766E] ring-1 ring-[#0F766E]'
                    : 'bg-white border-[#E7E2D4] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${option.accentClass}`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isSelected ? 'text-[#0F766E]' : 'text-slate-400'
                    }`}
                  >
                    {isSelected ? 'Selected' : option.shortLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-slate-900">{option.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {option.details}
                  </p>
                </div>

                <p className="mt-auto pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {option.availabilityNote}
                </p>
              </button>
            );
          })}
        </div>

        {/* Action & Safety Notice Bar */}
        <div className="mt-8 p-5 md:p-6 bg-white border border-[#E7E2D4] rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-3 max-w-2xl">
            <ShieldAlert
              className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="font-semibold text-slate-900">
                Verify payment details directly:
              </strong>{' '}
              The clinic does not publish an online payment link or UPI ID on public
              directories. Confirm accepted modes and full procedure estimates (RCT, braces,
              crowns) at the desk or via{' '}
              <a
                href={CLINIC_PROFILE.phoneHref}
                className="font-medium text-[#0F766E] hover:underline tabular-nums"
              >
                {CLINIC_PROFILE.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <a
            href={whatsappPaymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
            Confirm {current.shortLabel} on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
