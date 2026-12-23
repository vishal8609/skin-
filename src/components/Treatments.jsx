import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Clock, X } from "lucide-react";
import { treatmentCategories, treatments } from "../data/treatments";

export default function Treatments({ onBookAppointment }) {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [activeTreatment, setActiveTreatment] = useState(null);
  const dialogRef = useRef(null);

  const visibleTreatments =
    selectedCategory === "All Services"
      ? treatments
      : treatments.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeTreatment) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeTreatment]);

  const handleBookFromModal = (title) => {
    setActiveTreatment(null);
    onBookAppointment(title);
  };

  return (
    <section
      id="treatments"
      className="border-t border-[#E5E5E5] bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            Our Services
          </p>

          <h2 className="font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-[42px]">
            Specialised Treatments
          </h2>

          <p className="mt-3.5 text-base leading-7 text-[#666666]">
            Explore doctor-led skin, hair, and laser care tailored to your
            concerns.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter treatments by category"
          className="mb-10 flex flex-wrap justify-center gap-2.5"
        >
          {treatmentCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "bg-[#303030] text-white"
                    : "border border-[#E5E5E5] bg-[#F8F8F8] text-[#666666] hover:bg-[#F2F2F2] hover:text-[#252525]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 4-Column Treatment Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.03)] transition hover:shadow-lg"
            >
              <div>
                {/* Treatment Image with Category Pill */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute top-3 left-3 rounded-full border border-[#E5E5E5] bg-white/95 px-3 py-1 text-[11px] font-medium text-[#252525] shadow-xs backdrop-blur-sm">
                    {treatment.category}
                  </span>
                </div>

                {/* Duration & Sessions + Title + Description */}
                <div className="p-5 pb-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#888888]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} aria-hidden="true" />
                      <span>{treatment.duration}</span>
                    </span>
                    <span>{treatment.sessions}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-medium text-[#252525]">
                    {treatment.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#666666]">
                    {treatment.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5">
                <div className="flex items-center justify-between gap-2 border-t border-[#F0F0F0] pt-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTreatment(treatment)}
                    className="inline-flex items-center gap-1 font-medium text-[#252525] hover:underline"
                  >
                    <span>Explore Treatment</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>

                  <span className="text-[#888888]">Doctor-Led Care</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Treatment Details Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="treatment-detail-title"
        onCancel={(event) => {
          event.preventDefault();
          setActiveTreatment(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setActiveTreatment(null);
          }
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-xl overflow-y-auto rounded-3xl border border-[#E5E5E5] bg-white p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        {activeTreatment && (
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
              <img
                src={activeTreatment.image}
                alt={activeTreatment.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveTreatment(null)}
                aria-label="Close treatment details"
                className="absolute top-4 right-4 rounded-full border border-[#E5E5E5] bg-white/95 p-2 text-[#252525] shadow-sm hover:bg-white"
              >
                <X size={20} />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full border border-[#E5E5E5] bg-white/95 px-3 py-1 text-xs font-medium text-[#252525]">
                {activeTreatment.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666666]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  <span>Duration: {activeTreatment.duration}</span>
                </span>
                <span>•</span>
                <span>{activeTreatment.recommendedSessions}</span>
              </div>

              <h3
                id="treatment-detail-title"
                className="mt-3 font-serif text-2xl font-medium text-[#252525] sm:text-3xl"
              >
                {activeTreatment.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#4A4A4A]">
                {activeTreatment.summary}
              </p>

              <div className="mt-5 rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <p className="text-xs font-semibold tracking-wider text-[#888888] uppercase">
                  How It Works
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[#666666]">
                  {activeTreatment.whatIsIt}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleBookFromModal(activeTreatment.title)}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#303030] px-5 py-3 text-sm font-medium text-white hover:bg-[#1e1e1e]"
                >
                  <CalendarDays size={17} aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F8F8F8]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
