import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/clinicData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-20 md:py-24 border-t border-slate-200 bg-[#F0FDFA]"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-[#0F766E]">Common Questions</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
            Before Your Visit to Bhadrak
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Quick answers about location opposite HDFC Bank, Sunday timings, consultation fees,
            and WhatsApp booking.
          </p>
        </div>

        <div className="divide-y divide-[#CCFBF1] border-t border-b border-[#99F6E4] bg-white rounded-lg overflow-hidden shadow-xs">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F766E]"
                >
                  <span className="text-[15px] md:text-base font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.75}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-[15px] leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <a
            href={buildWhatsAppUrl(
              'Hello Dr. B.K. Sahu Dental Clinic, I have a quick question before visiting.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:text-[#065F46] underline-offset-4 hover:underline"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Still have a question? Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
