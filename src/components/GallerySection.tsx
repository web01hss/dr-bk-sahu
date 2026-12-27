import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { CLINIC_PROFILE, DEFAULT_GALLERY_PHOTOS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = DEFAULT_GALLERY_PHOTOS;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 md:py-24 border-t border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E]">Real Clinic Photos</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight text-slate-900 text-balance">
              Inside Dr. B.K. Sahu Dental Clinic
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Authentic photographs showing Dr. B.K. Sahu in consultation, the Bankashi waiting
              area and reception desk, and clinical orthodontic and root canal work. Click any
              photo to view it full size.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm shrink-0">
            <a
              href={CLINIC_PROFILE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] hover:text-[#115E59] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Google Maps Photos
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href={CLINIC_PROFILE.justdialGalleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#B45309] hover:text-[#92400E] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Justdial Gallery
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href={CLINIC_PROFILE.appleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-[#0F766E] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Apple Maps
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <figure
              key={photo.id}
              className="group flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-[#F8FAFC] transition-colors hover:border-[#0F766E]/50"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900/5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F766E]"
              >
                <ClinicImage
                  src={photo.src}
                  alt={photo.title}
                  className={`w-full h-full object-cover ${
                    photo.objectPosition ?? 'object-center'
                  } transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                />
              </button>
              <figcaption className="p-5 flex-1 flex flex-col justify-between gap-2 bg-white border-t border-slate-200">
                <div>
                  <p className="text-xs font-medium text-[#0F766E]">
                    {photo.sourceLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-medium text-slate-900">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {photo.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[60vh] max-h-[560px] bg-slate-950 flex items-center justify-center">
              <ClinicImage
                src={activePhoto.src}
                alt={activePhoto.title}
                loading="eager"
                className="w-full h-full object-contain bg-slate-950"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 right-3 p-2 rounded-md bg-slate-900/80 text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-slate-900/80 text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-slate-900/80 text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                </>
              )}
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
              <div>
                <h3 className="text-lg font-medium text-slate-900">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{activePhoto.caption}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0 text-xs text-slate-500 tabular-nums">
                <span>{activePhoto.sourceLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
