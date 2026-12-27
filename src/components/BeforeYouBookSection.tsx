import { CheckCircle2, Lock } from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicData';

const PRE_BOOKING_ROWS = [
  {
    item: 'Consultation Fee',
    detail: `${CLINIC_PROFILE.consultationFee} standard consultation (approximate). Procedure costs for root canal, crowns, fillings, or braces are confirmed after examination.`,
  },
  {
    item: 'Visiting Timings',
    detail:
      'Monday – Saturday: 12:00 PM – 6:00 PM · Sunday: 9:00 AM – 1:00 PM. Select listings mention morning shifts from 8:00 AM, so please confirm on WhatsApp or call before travelling.',
  },
  {
    item: 'Clinic Location',
    detail: `${CLINIC_PROFILE.addressLine1}, ${CLINIC_PROFILE.addressLine2}.`,
  },
  {
    item: 'What to Bring',
    detail:
      'Any previous dental prescriptions, X-rays, list of ongoing medicines (e.g., blood thinners, diabetes, or BP medication), and an active mobile number for confirmation.',
  },
  {
    item: 'Payment Options',
    detail:
      'Cash at clinic, UPI (GPay / PhonePe / Paytm), Card, or Bank Transfer for planned procedures. Always verify official payment details at the reception desk.',
  },
  {
    item: 'How Booking Works',
    detail:
      '1. Fill out your visit details below · 2. Send the pre-filled message on WhatsApp or call +91 92386 87226 · 3. Arrive opposite HDFC Bank and confirm your consultation at the desk.',
  },
  {
    item: 'Urgent Tooth Pain',
    detail:
      'For severe pain, swelling, or bleeding, call or message directly on WhatsApp rather than waiting for an afternoon slot confirmation.',
  },
  {
    item: 'Patient Privacy',
    detail:
      'Other patients’ personal names, phone numbers, and treatment records are strictly private and are never displayed publicly on this website.',
  },
] as const;

export function BeforeYouBookSection() {
  return (
    <section
      id="before-booking"
      className="py-16 md:py-20 bg-[#F0FDFA] border-t border-[#CCFBF1]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#0F766E]">Before You Book</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-[#0B1F2E] text-balance">
            Everything Patients Should Know First
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
            Clear row-by-row details covering fees, timings, what to bring, how booking works,
            and privacy so every patient understands the visit process before requesting an
            appointment.
          </p>
        </div>

        <div className="bg-white border border-[#99F6E4] rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#0B1F2E] text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-xs font-semibold tracking-wide w-56"
                  >
                    Detail
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-xs font-semibold tracking-wide">
                    What to Expect Before Your Appointment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PRE_BOOKING_ROWS.map((row) => (
                  <tr
                    key={row.item}
                    className="hover:bg-[#F8FAFC] transition-colors align-top"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-semibold text-slate-900 whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2">
                        {row.item === 'Patient Privacy' ? (
                          <Lock
                            className="w-4 h-4 text-[#0F766E] shrink-0"
                            strokeWidth={1.75}
                          />
                        ) : (
                          <CheckCircle2
                            className="w-4 h-4 text-[#059669] shrink-0"
                            strokeWidth={1.75}
                          />
                        )}
                        {row.item}
                      </span>
                    </th>
                    <td className="px-6 py-4 text-slate-700 leading-relaxed">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
