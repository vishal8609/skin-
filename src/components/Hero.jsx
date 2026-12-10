import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  ShieldCheck,
  Award,
  Star,
} from "lucide-react";
import { clinic } from "../data/clinic";

export default function Hero({ onBookAppointment }) {
  return (
    <section
      id="home"
      className="relative bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[58fr_42fr] lg:gap-14">
        {/* Left Side — 58% Width */}
        <div className="min-w-0">
          {/* Minimalist Clinic Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-1.5 text-xs font-medium tracking-wide text-[#666666]">
            <span>{clinic.tagline}</span>
          </div>

          {/* Main Heading */}
          <h1 className="mt-5 font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#252525]">
            Discover Your Best
            <span className="mt-1 block">
              <em className="font-normal italic text-[#303030]">Skin, Hair</em> &amp; Beauty.
            </span>
          </h1>

          {/* Doctor-Led Description */}
          <p className="mt-5 max-w-xl text-base leading-7 text-[#666666] sm:text-[17px]">
            Personalized skin, hair and laser aesthetic care with professional
            guidance and attention to your individual needs. Led by{" "}
            {clinic.doctorName} in Sangamner.
          </p>

          {/* Minimalist Practice Experience */}
          <p className="mt-3.5 flex items-center gap-2 text-[13.5px] leading-snug text-[#888888]">
            <Award size={15} className="shrink-0 text-[#888888]" aria-hidden="true" />
            <span>{clinic.experienceSummary}</span>
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#303030] px-6 py-3.5 text-sm font-medium text-white shadow-sm hover:bg-[#1e1e1e]"
            >
              <CalendarDays size={17} aria-hidden="true" />
              <span>Book Appointment</span>
            </button>

            <a
              href="#treatments"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#E5E5E5] bg-white px-6 py-3.5 text-sm font-medium text-[#252525] hover:border-[#CCCCCC] hover:bg-[#F8F8F8]"
            >
              <span>Explore Treatments</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          {/* Verified Clinic Highlights */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E5E5E5] pt-6 text-[13px] text-[#666666]">
            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 font-medium text-[#252525] hover:underline"
            >
              <Star
                size={15}
                className="shrink-0 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span>
                {clinic.googleRating} Google Rating ({clinic.googleReviewCount} Reviews)
              </span>
            </a>

            <div className="inline-flex items-center gap-2">
              <Clock size={15} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>
                {clinic.timingShort} · {clinic.thursdaySummary}
              </span>
            </div>

            <div className="inline-flex items-center gap-2">
              <ShieldCheck size={15} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>Women-Led Aesthetic Clinic</span>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-[#252525] hover:underline"
            >
              <MapPin size={15} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>{clinic.location}</span>
            </a>
          </div>
        </div>

        {/* Right Side — 42% Width */}
        <div id="doctor" className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-[#F2F2F2] shadow-[0_20px_50px_rgba(37,37,37,0.10)]">
            <img
              src={clinic.heroImage}
              alt={`${clinic.doctorName} — ${clinic.qualification}`}
              width={1166}
              height={1600}
              fetchPriority="high"
              className="aspect-[3/4] w-full object-cover object-[center_14%]"
            />

            {/* Floating Translucent Profile Card */}
            <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-[#E5E5E5]/90 bg-white/92 px-4 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:inset-x-5 sm:bottom-5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F8F8F8] font-serif text-sm font-semibold tracking-wider text-[#252525]"
                >
                  {clinic.doctorInitials}
                </div>

                <div className="min-w-0">
                  <p className="font-serif text-lg font-medium leading-tight text-[#252525] sm:text-xl">
                    {clinic.doctorName}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#666666] sm:text-[13px]">
                    {clinic.qualification}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
