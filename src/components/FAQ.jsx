import { ArrowRight } from "lucide-react";
import { faqs } from "../data/faqs";
import FAQAccordion from "./FAQAccordion";

export default function FAQ({ onOpenFaqPage }) {
  const featuredFaqs = faqs.filter((item) => item.featured);

  return (
    <section
      id="faq"
      className="border-t border-[#E5E5E5] bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            Questions Answered
          </p>

          <h2 className="font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-[42px]">
            Frequently Asked Questions
          </h2>

          <p className="mt-3.5 text-base leading-7 text-[#666666]">
            Verified clinical answers about our procedures, consultations, and
            safety standards.
          </p>
        </div>

        <FAQAccordion items={featuredFaqs} />

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenFaqPage}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F2F2F2]"
          >
            <span>View All Frequently Asked Questions</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

