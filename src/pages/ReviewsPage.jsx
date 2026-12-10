import { useState } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays, Star } from "lucide-react";
import { clinic } from "../data/clinic";
import { reviews } from "../data/reviews";
import ReviewCard from "../components/ReviewCard";
import { GoogleGIcon } from "../components/SocialIcons";

export default function ReviewsPage({ onBackHome, onBookAppointment }) {
  const categories = [
    "All Reviews",
    ...Array.from(new Set(reviews.map((review) => review.treatment))),
  ];
  const [selectedCategory, setSelectedCategory] = useState("All Reviews");

  const filteredReviews =
    selectedCategory === "All Reviews"
      ? reviews
      : reviews.filter((review) => review.treatment === selectedCategory);

  return (
    <div className="bg-white">
      {/* Page Hero & Rating Summary */}
      <section className="border-b border-[#E5E5E5] bg-[#F8F8F8] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-medium text-[#252525] hover:bg-[#F2F2F2]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-[#888888] uppercase">
                <span>Verified Patient Feedback</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#252525]">
                  {clinic.googleRating} / 5.0 Google Rating
                </span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#252525] sm:text-5xl">
                Patient Reviews in Sangamner
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#666666]">
                Read authentic Google reviews from patients who visited{" "}
                {clinic.name} for skin, hair, and laser consultations with{" "}
                {clinic.doctorName}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={clinic.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-2.5 text-sm font-medium text-[#252525] hover:bg-[#F2F2F2]"
                >
                  <GoogleGIcon size={15} />
                  <span>Read All {clinic.googleReviewCount} Reviews on Google</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onBookAppointment()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#303030] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e1e1e]"
                >
                  <CalendarDays size={16} aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>

            {/* Rating Summary Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#888888] uppercase">
                    Google Rating
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-serif text-5xl font-medium text-[#252525]">
                      {clinic.googleRating}
                    </span>
                    <span className="text-sm text-[#888888]">/ 5.0</span>
                  </div>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8]">
                  <GoogleGIcon size={24} />
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-[#666666]">
                Based on{" "}
                <span className="font-semibold text-[#252525]">
                  {clinic.googleReviewCount} Google reviews
                </span>{" "}
                for {clinic.name}, {clinic.location}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Reviews Grid */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter reviews by treatment"
            className="mb-10 flex flex-wrap gap-2.5"
          >
            {categories.map((category) => {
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

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Bottom Google CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-6 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#252525]">
                Want to read all {clinic.googleReviewCount} patient reviews?
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                View the complete list of verified reviews directly on Google Maps.
              </p>
            </div>

            <a
              href={clinic.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#303030] px-5 py-3 text-sm font-medium text-white hover:bg-[#1e1e1e]"
            >
              <span>Open Google Reviews</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

