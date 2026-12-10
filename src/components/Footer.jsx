import {
  Phone,
  MapPin,
  ArrowUp,
  Mail,
  Clock,
  Navigation,
} from "lucide-react";
import { clinic } from "../data/clinic";
import { treatments } from "../data/treatments";
import { whatsappLink } from "../utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./SocialIcons";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Treatments", href: "#treatments" },
  { name: "Gallery", href: "#gallery" },
  { name: "Patient Reviews", href: "#reviews" },
  { name: "Instagram Reels", href: "#instagram" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Footer({
  currentPage = "home",
  onNavigateHome,
  onOpenReviewsPage,
  onOpenFaqPage,
}) {
  return (
    <footer className="bg-[#252525] px-4 pt-16 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Clinic Branding */}
          <div>
            <div className="flex items-center gap-3">
              {clinic.logo && (
                <img
                  src={clinic.logo}
                  alt={clinic.name}
                  width={52}
                  height={52}
                  loading="lazy"
                  className="h-13 w-13 shrink-0 rounded-full border border-white/20 object-cover"
                />
              )}
              <div>
                <h2 className="font-serif text-xl font-medium text-white">
                  {clinic.name}
                </h2>
                <p className="text-xs text-[#CCCCCC]">
                  {clinic.doctorName}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#B5B5B5]">
              Personalized skin, hair and laser aesthetic care in{" "}
              {clinic.location}.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Skin Aesthetics Clinic on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
              >
                <InstagramIcon size={18} />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Skin Aesthetics Clinic on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h3 className="mb-5 font-sans text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      if (currentPage !== "home") {
                        event.preventDefault();
                        onNavigateHome?.(link.href);
                      }
                    }}
                    className="text-sm text-[#B5B5B5] hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/reviews"
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenReviewsPage?.();
                  }}
                  className="text-sm text-[#B5B5B5] hover:text-white"
                >
                  Reviews Page
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenFaqPage?.();
                  }}
                  className="text-sm text-[#B5B5B5] hover:text-white"
                >
                  All FAQs Page
                </a>
              </li>
            </ul>
          </div>

          {/* Treatment Categories */}
          <div>
            <h3 className="mb-5 font-sans text-sm font-semibold tracking-wider text-white uppercase">
              Treatments
            </h3>

            <ul className="flex flex-col gap-3">
              {treatments.map((treatment) => (
                <li key={treatment.id}>
                  <a
                    href="#treatments"
                    onClick={(event) => {
                      if (currentPage !== "home") {
                        event.preventDefault();
                        onNavigateHome?.("#treatments");
                      }
                    }}
                    className="text-sm text-[#B5B5B5] hover:text-white"
                  >
                    {treatment.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Hours & Contact */}
          <div>
            <h3 className="mb-5 font-sans text-sm font-semibold tracking-wider text-white uppercase">
              Clinic Contact &amp; Hours
            </h3>

            <div className="space-y-3.5 text-sm text-[#B5B5B5]">
              <div className="flex items-start gap-2.5">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#888888]" aria-hidden="true" />
                <div>
                  <p>{clinic.openingHours}</p>
                  <p className="mt-0.5 text-white">{clinic.thursdayHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#888888]" aria-hidden="true" />
                <p>{clinic.address}</p>
              </div>

              <a
                href={clinic.telUrl}
                className="flex items-center gap-2.5 text-[#B5B5B5] hover:text-white"
              >
                <Phone size={17} className="shrink-0 text-[#888888]" aria-hidden="true" />
                <span>{clinic.phoneDisplay}</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#B5B5B5] hover:text-white"
              >
                <WhatsAppIcon size={17} className="shrink-0 text-[#25D366]" />
                <span>WhatsApp Appointment</span>
              </a>

              {clinic.email && (
                <a
                  href={`mailto:${clinic.email}`}
                  className="flex items-center gap-2.5 break-all text-[#B5B5B5] hover:text-white"
                >
                  <Mail size={17} className="shrink-0 text-[#888888]" aria-hidden="true" />
                  <span>{clinic.email}</span>
                </a>
              )}

              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 pb-24 text-xs text-[#999999] sm:pb-8 md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="inline-flex items-center gap-1.5 text-xs text-[#B5B5B5] hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
