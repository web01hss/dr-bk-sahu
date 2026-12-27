import { useEffect, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { CLINIC_PROFILE, buildWhatsAppUrl } from '../data/clinicData';

const QUICK_PROMPTS = [
  {
    label: 'Book a consultation',
    text: 'Hello Dr. B.K. Sahu Dental Clinic, I would like to book a dental consultation.',
  },
  {
    label: 'Confirm today’s timings',
    text: 'Hello, could you please confirm today’s clinic open timings in Bankashi, Bhadrak?',
  },
  {
    label: 'Tooth pain / urgent care',
    text: 'Hello, I have tooth pain and need an urgent appointment check-up.',
  },
  {
    label: 'Braces / RCT enquiry',
    text: 'Hello, I would like to ask about Root Canal Treatment (RCT) or braces consultation.',
  },
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const trimmed = customMessage.trim();
  const sendHref = buildWhatsAppUrl(
    trimmed ||
      'Hello Dr. B.K. Sahu Dental Clinic, I would like to inquire about an appointment.'
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp quick message"
          className="w-[calc(100vw-2rem)] max-w-xs bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="bg-[#0B1F2E] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{CLINIC_PROFILE.fullName}</p>
              <p className="text-xs text-slate-300 tabular-nums">
                WhatsApp · {CLINIC_PROFILE.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close WhatsApp menu"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-[#F8FAFC]">
            <p className="text-xs font-medium text-slate-600">
              Choose a quick message to start on WhatsApp:
            </p>
            <div className="flex flex-col gap-2">
              {QUICK_PROMPTS.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(item.text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="px-3.5 py-2 text-xs font-medium text-[#0F766E] bg-white border border-slate-200 hover:border-[#059669] hover:bg-[#ECFDF5] rounded-md transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={customMessage}
                onChange={(event) => setCustomMessage(event.target.value)}
                placeholder="Type your message..."
                aria-label="Custom WhatsApp message"
                className="flex-1 min-w-0 px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#059669]"
              />
              <a
                href={sendHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center p-2 text-white bg-[#059669] hover:bg-[#047857] rounded-md transition-colors shrink-0"
                aria-label="Send message on WhatsApp"
              >
                <Send className="w-4 h-4" strokeWidth={1.9} />
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold shadow-lg transition-transform duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
      >
        {isOpen ? (
          <X className="w-5 h-5" strokeWidth={2} />
        ) : (
          <MessageCircle className="w-5 h-5" strokeWidth={2} />
        )}
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
