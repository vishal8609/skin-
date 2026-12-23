import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { clinic } from "../data/clinic";

const features = [
  {
    icon: Heart,
    title: "Personalised Care",
    description: "Consultations tailored to your individual skin and hair concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Patient-Focused Approach",
    description: "Your comfort, safety and long-term skin health come first.",
  },
  {
    icon: Sparkles,
    title: "Aesthetic Care",
    description: "Clinical guidance across skin, hair and laser aesthetic treatments.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-[#E5E5E5] bg-[#F8F8F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Official Clinic Crest Showcase */}
        <div className="overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-white p-8 shadow-sm sm:p-10">
          <div className="mx-auto flex max-w-sm flex-col items-center text-center">
            <img
              src={clinic.logo}
              alt={`${clinic.name} crest`}
              width={400}
              height={400}
              loading="lazy"
              className="aspect-square w-52 rounded-full border border-[#E5E5E5] object-cover shadow-sm sm:w-64"
            />
            <p className="mt-6 font-serif text-2xl font-medium text-[#252525]">
              {clinic.name}
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-[0.2em] text-[#888888] uppercase">
              {clinic.location}
            </p>
          </div>
        </div>

        {/* About Content */}
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            About Skin Aesthetics
          </p>

          <h2 className="font-serif text-3xl leading-tight font-medium text-[#252525] sm:text-4xl lg:text-[42px]">
            A personalised approach to skin and aesthetic care.
          </h2>

          <p className="mt-5 text-base leading-7 text-[#666666]">
            {clinic.about}
          </p>

          <div className="mt-8 space-y-5">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="rounded-xl border border-[#E5E5E5] bg-white p-3.5 text-[#303030]">
                  <Icon size={21} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-sans text-base font-semibold text-[#252525]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#666666]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
