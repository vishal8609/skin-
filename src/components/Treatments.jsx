import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { treatments } from "../data/treatments";

export default function Treatments({ onBookAppointment }) {
  return (
    <section id="treatments" className="bg-white px-6 py-24">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-neutral-500">
            OUR SERVICES
          </p>

          <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">
            Specialised Treatments
          </h2>

          <p className="mt-5 leading-7 text-neutral-600">
            Explore our skin, hair and aesthetic consultation services.
          </p>

        </div>

        {/* Treatment Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {treatments.map((treatment, index) => (
            <motion.article
              key={treatment.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-xl"
            >

              {/* Treatment Image */}
              <div className="overflow-hidden bg-neutral-100">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  loading="lazy"
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Treatment Details */}
              <div className="p-6">

                <h3 className="font-serif text-2xl text-neutral-900">
                  {treatment.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-neutral-600">
                  {treatment.description}
                </p>

                <button
                  type="button"
                  onClick={() => onBookAppointment(treatment.title)}
                  className="mt-5 flex w-full items-center justify-between rounded-lg border border-neutral-300 px-4 py-3 text-sm font-medium text-neutral-800 transition hover:bg-neutral-800 hover:text-white"
                >
                  Book Consultation
                  <ArrowUpRight size={18} />
                </button>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}