import { ArrowRight } from "lucide-react";
import { clinic } from "../data/clinic";
import { reviews } from "../data/reviews";
import ReviewCard from "./ReviewCard";

export default function Testimonials({ onOpenReviewsPage }) {
  if (reviews.length === 0) return null;

  return (
    <section
      id="reviews"
      className="border-t border-[#E5E5E5] bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <span id="testimonials" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl">
        {/* Section Header + Action Buttons */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#888888] uppercase">
              <span>Verified Patient Feedback</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#252525]">
                {clinic.googleRating} / 5.0 Google Rating
              </span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-[42px]">
              What Patients Say in Sangamner
            </h2>

            <p className="mt-3.5 text-base leading-7 text-[#666666]">
              Read authentic Google reviews from clients who achieved genuine
              skin and hair transformations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={clinic.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-2.5 text-sm font-medium text-[#252525] hover:bg-[#F8F8F8]"
            >
              <span>Read All {clinic.googleReviewCount} Reviews on Google</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenReviewsPage}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#303030] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e1e1e]"
            >
              <span>Reviews Page</span>
            </button>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
