import { Star, BadgeCheck } from "lucide-react";
import { GoogleGIcon } from "./SocialIcons";

export default function ReviewCard({ review }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[0_6px_20px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]">
      <div>
        {/* Top Row: Avatar, Reviewer, Google Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F2F2F2] text-xs font-semibold text-[#252525]"
            >
              {review.initials}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate font-sans text-sm font-semibold text-[#252525]">
                  {review.name}
                </h3>
                <BadgeCheck
                  size={14}
                  className="shrink-0 text-[#666666]"
                  aria-label="Verified patient"
                />
              </div>
              <p className="text-xs text-[#888888]">{review.date}</p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#F8F8F8] px-2.5 py-1 text-[11px] font-medium text-[#666666]">
            <GoogleGIcon size={12} />
            <span>Review</span>
          </span>
        </div>

        {/* Star Rating */}
        <div className="mt-4 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={14}
                className={
                  index < review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "text-[#D4D4D4]"
                }
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#252525]">
            {review.rating.toFixed(1)}
          </span>
        </div>

        {/* Review Quote */}
        <p className="mt-3.5 text-sm leading-6 italic text-[#4A4A4A]">
          "{review.comment}"
        </p>
      </div>

      {/* Footer Meta */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F0F0] pt-4 text-xs">
        <p className="text-[#888888]">
          Treatment:{" "}
          <span className="font-medium text-[#252525]">{review.treatment}</span>
        </p>
        <span className="text-[#888888]">{review.location}</span>
      </div>
    </article>
  );
}

