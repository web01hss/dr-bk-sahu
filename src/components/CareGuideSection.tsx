import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { CARE_CONCERNS, buildWhatsAppUrl } from '../data/clinicData';

export function CareGuideSection() {
  const [selectedId, setSelectedId] = useState<string>(CARE_CONCERNS[0].id);
  const current =
    CARE_CONCERNS.find((item) => item.id === selectedId) ?? CARE_CONCERNS[0];

  return (
    <section
      id="care-guide"
      className="py-20 md:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#0F766E]">Interactive Care Guide</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
            What Brings You In Today?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Select a dental concern to preview the recommended treatment, typical visit steps,
            and send a tailored message directly to the clinic on WhatsApp.
          </p>
        </div>

        {/* Interactive Concern Tabs */}
        <div
          role="tablist"
          aria-label="Select dental concern"
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200"
        >
          {CARE_CONCERNS.map((concern) => {
            const isActive = concern.id === current.id;
            return (
              <button
                key={concern.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedId(concern.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'bg-[#0B1F2E] text-white'
                    : 'bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
                }`}
              >
                {concern.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Guidance Panel */}
        <div
          key={current.id}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#B45309]">Recommended Approach</p>
            <h3 className="mt-2 text-2xl md:text-3xl font-medium text-slate-900">
              {current.recommendedTreatment}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {current.summary}
            </p>

            <div className="mt-6 p-4 rounded-md bg-[#FFFBEB] border border-[#FDE68A]">
              <p className="text-xs font-semibold text-[#92400E]">Helpful Before You Visit</p>
              <p className="mt-1 text-sm text-[#78350F] leading-relaxed">
                {current.prepTip}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(current.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                Ask on WhatsApp
              </a>
              <a
                href="#visit"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                See hours & directions
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 border border-slate-200 rounded-lg bg-[#F0FDFA] p-6 md:p-8">
            <h4 className="font-display text-xl font-medium text-slate-900">
              What to Expect During Your Visit
            </h4>
            <ol className="mt-5 space-y-4">
              {current.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white border border-[#99F6E4] text-xs font-semibold text-[#0F766E] tabular-nums shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-slate-800">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6 pt-5 border-t border-[#CCFBF1] flex items-center gap-2 text-xs text-[#0F766E] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Standard consultation listed near ₹300 — confirm full estimates upfront.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
