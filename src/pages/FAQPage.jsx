import { useState } from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { clinic } from "../data/clinic";
import { faqCategories, faqs } from "../data/faqs";
import { whatsappLink } from "../utils/whatsapp";
import FAQAccordion from "../components/FAQAccordion";
import { WhatsAppIcon } from "../components/SocialIcons";

export default function FAQPage({ onBackHome, onBookAppointment }) {
  const [selectedCategory, setSelectedCategory] = useState("All Questions");

  const filteredFaqs =
    selectedCategory === "All Questions"
      ? faqs
      : faqs.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E5E5] bg-[#F8F8F8] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-medium text-[#252525] hover:bg-[#F2F2F2]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <p className="mt-7 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            Questions Answered
          </p>

          <h1 className="mt-2.5 font-serif text-3xl font-medium text-[#252525] sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-3.5 max-w-2xl text-base leading-7 text-[#666666]">
            Clear guidance on consultations with {clinic.doctorName}, clinic
            hours, skin and hair protocols, laser safety, and pre- and
            post-treatment care.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter questions by category"
            className="mb-8 flex flex-wrap gap-2.5"
          >
            {faqCategories.map((category) => {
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

          <FAQAccordion
            key={selectedCategory}
            items={filteredFaqs}
            defaultOpenId={filteredFaqs[0]?.id || ""}
          />

          {/* Consultation Prompt */}
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-6 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#252525]">
                Still have a specific skin or hair question?
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Reach our clinic reception on WhatsApp or request an in-clinic
                consultation.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-[#252525] hover:bg-[#F2F2F2]"
              >
                <WhatsAppIcon size={17} className="text-[#25D366]" />
                <span>WhatsApp Clinic</span>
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
        </div>
      </section>
    </div>
  );
}

