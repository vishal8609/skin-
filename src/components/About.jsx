import { ArrowRight, CalendarDays } from "lucide-react";

const highlights = [
  {
    title: "Skin Care",
    description: "Acne, Peels, Melasma, HydraFacial",
  },
  {
    title: "Hair Trichology",
    description: "PRP, GFC, Scalp Detox, Hair Fall",
  },
  {
    title: "Laser Aesthetics",
    description: "Diode Laser, Q-Switch Laser",
  },
];

export default function About({ onBookAppointment }) {
  return (
    <section
      id="about"
      className="border-t border-[#E5E5E5] bg-[#F8F8F8] px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left Side — Facility Photograph */}
        <div className="relative overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-white shadow-md">
          <img
            src="/images/reel-clinic.webp"
            alt="Skin Aesthetics treatment facility in Sangamner"
            loading="lazy"
            className="aspect-square w-full object-cover"
          />

          <span className="absolute top-4 left-4 rounded-full border border-[#E5E5E5] bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#252525] shadow-sm backdrop-blur-sm">
            Sangamner Facility
          </span>
        </div>

        {/* Right Side — About Content */}
        <div>
          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#666666] uppercase">
            The Skin Aesthetics Experience
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-tight font-medium text-[#252525] sm:text-4xl lg:text-[44px]">
            About Skin Aesthetics
          </h2>

          <p className="mt-4 text-base leading-7 text-[#666666]">
            At Skin Aesthetics, we focus on personalized skin, hair and
            aesthetic care in a welcoming environment. Our approach combines
            thoughtful consultation with treatment plans tailored to individual
            needs.
          </p>

          {/* Three Care Pillars */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-4"
              >
                <h3 className="font-serif text-base font-medium text-[#252525]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#666666]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#treatments"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#303030] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#1e1e1e]"
            >
              <span>Learn More About Skin Aesthetics</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onBookAppointment?.()}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F2F2F2]"
            >
              <CalendarDays size={16} aria-hidden="true" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
