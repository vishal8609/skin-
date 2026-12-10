import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  CalendarDays,
} from "lucide-react";
import { clinic } from "../data/clinic";
import { whatsappLink } from "../utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./SocialIcons";

export default function Contact({ onBookAppointment }) {
  return (
    <section
      id="contact"
      className="border-t border-[#E5E5E5] bg-[#F8F8F8] px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            Visit Our Clinic
          </p>

          <h2 className="font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-5xl">
            Get in Touch
          </h2>

          <p className="mt-4 text-base text-[#666666]">
            We look forward to welcoming you at {clinic.name}.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Side — Clinic Contact Details */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#E5E5E5] bg-white p-6 shadow-sm sm:p-10">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#252525] sm:text-3xl">
                {clinic.name}
              </h3>
              <p className="mt-1 text-sm text-[#888888]">
                Consultation: {clinic.doctorName}
              </p>

              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-3 text-[#303030]">
                    <MapPin size={21} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#252525]">
                      Clinic Location
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#666666]">
                      {clinic.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-3 text-[#303030]">
                    <Clock size={21} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#252525]">
                      Clinic Opening Hours
                    </p>
                    <p className="mt-1 text-sm text-[#666666]">
                      {clinic.openingHours}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#252525]">
                      {clinic.thursdayHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-3 text-[#303030]">
                    <Phone size={21} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#252525]">
                      Mobile &amp; WhatsApp
                    </p>
                    <a
                      href={clinic.telUrl}
                      className="mt-1 block text-sm font-medium text-[#252525] hover:underline"
                    >
                      {clinic.phoneDisplay}
                    </a>
                  </div>
                </div>

                {clinic.email && (
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-3 text-[#303030]">
                      <Mail size={21} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#252525]">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${clinic.email}`}
                        className="mt-1 block break-all text-sm text-[#666666] hover:text-[#252525] hover:underline"
                      >
                        {clinic.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Active Action Links */}
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#303030] px-5 py-3 text-sm font-medium text-white hover:bg-[#1e1e1e]"
              >
                <CalendarDays size={17} aria-hidden="true" />
                <span>Book Appointment</span>
              </button>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F8F8F8]"
              >
                <WhatsAppIcon size={17} className="text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F8F8F8]"
              >
                <InstagramIcon size={17} className="text-[#252525]" />
                <span>Instagram</span>
              </a>

              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-5 py-3 text-sm font-medium text-[#252525] hover:bg-[#F2F2F2]"
              >
                <Navigation size={17} aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Side — Google Maps Location Embed */}
          <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-white shadow-sm">
            {clinic.googleMapsEmbedUrl ? (
              <iframe
                src={clinic.googleMapsEmbedUrl}
                title="Skin Aesthetics Clinic Sangamner Location Map"
                className="h-[340px] w-full flex-1 border-0 sm:h-[410px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-[340px] flex-1 flex-col items-center justify-center bg-[#F2F2F2] p-8 text-center sm:h-[410px]">
                <MapPin size={36} className="text-[#666666]" aria-hidden="true" />
                <p className="mt-4 font-serif text-xl text-[#252525]">
                  {clinic.name}
                </p>
                <p className="mt-1 text-sm text-[#666666]">
                  {clinic.address}
                </p>
              </div>
            )}

            <div className="border-t border-[#E5E5E5] bg-white p-5">
              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#303030] px-5 py-3.5 text-sm font-medium text-white hover:bg-[#1e1e1e]"
              >
                <Navigation size={17} aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
