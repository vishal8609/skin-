import { useEffect, useState } from "react";
import {
  Menu,
  X,
  CalendarDays,
  MapPin,
  Clock,
  Phone,
  Stethoscope,
} from "lucide-react";
import { clinic } from "../data/clinic";
import { whatsappLink } from "../utils/whatsapp";
import { WhatsAppIcon } from "./SocialIcons";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About Us", href: "#about", id: "about" },
  { name: "Treatments", href: "#treatments", id: "treatments" },
  { name: "Gallery", href: "#gallery", id: "gallery" },
  { name: "Reviews", href: "#reviews", id: "reviews" },
  { name: "FAQ", href: "#faq", id: "faq" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar({
  onBookAppointment,
  currentPage = "home",
  onNavigateHome,
  onOpenReviewsPage,
  onOpenFaqPage,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (currentPage !== "home") return;

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.15, 0.4, 0.7],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [currentPage]);

  const handleNavClick = (event, link) => {
    setIsOpen(false);
    if (link.id === "reviews" && currentPage === "reviews") {
      event.preventDefault();
      onOpenReviewsPage?.();
      return;
    }
    if (link.id === "faq" && currentPage === "faq") {
      event.preventDefault();
      onOpenFaqPage?.();
      return;
    }
    if (currentPage !== "home") {
      event.preventDefault();
      setActiveSection(link.id);
      onNavigateHome?.(link.href);
      return;
    }
    setActiveSection(link.id);
  };

  const handleBooking = () => {
    setIsOpen(false);
    onBookAppointment();
  };

  return (
    <>
      {/* Top Information Bar */}
      <div className="border-b border-[#E5E5E5] bg-[#F8F8F8] text-xs text-[#666666]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="hidden font-medium text-[#252525] sm:inline">
              {clinic.name}
            </span>
            <span className="hidden text-[#CCCCCC] sm:inline" aria-hidden="true">
              |
            </span>

            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>{clinic.location}</span>
            </span>

            <span className="text-[#CCCCCC]" aria-hidden="true">
              ·
            </span>

            <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <Clock size={13} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>{clinic.timingShort}</span>
              <span className="text-[#CCCCCC]" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#252525]">
                {clinic.thursdaySummary}
              </span>
            </span>

            <span className="hidden text-[#CCCCCC] xl:inline" aria-hidden="true">
              |
            </span>

            <span className="hidden items-center gap-1.5 xl:inline-flex">
              <Stethoscope size={13} className="shrink-0 text-[#888888]" aria-hidden="true" />
              <span>Consultation: {clinic.doctorName}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={clinic.telUrl}
              className="inline-flex items-center gap-1.5 font-medium text-[#252525] hover:text-[#666666]"
            >
              <Phone size={13} className="shrink-0 text-[#666666]" aria-hidden="true" />
              <span>{clinic.phoneDisplay}</span>
            </a>

            <span className="text-[#CCCCCC]" aria-hidden="true">
              |
            </span>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#252525] hover:text-[#666666]"
            >
              <WhatsAppIcon size={13} className="shrink-0 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
          {/* Clinic Brand */}
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, navLinks[0])}
            className="flex min-w-0 items-center gap-3"
          >
            {clinic.logo && (
              <img
                src={clinic.logo}
                alt={clinic.name}
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-full border border-[#E5E5E5] object-cover"
              />
            )}

            <div className="min-w-0">
              <p className="truncate font-serif text-base font-semibold tracking-wide text-[#252525] sm:text-lg">
                {clinic.name}
              </p>
              <p className="truncate text-[11px] font-medium tracking-wider text-[#888888] uppercase">
                {clinic.doctorName}
              </p>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav aria-label="Primary" className="flex items-center gap-3 lg:gap-5 xl:gap-7">
            <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
              {navLinks.map((link) => {
                const isActive =
                  currentPage === "reviews"
                    ? link.id === "reviews"
                    : currentPage === "faq"
                      ? link.id === "faq"
                      : activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => handleNavClick(event, link)}
                      className={`relative py-1 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#252525] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#303030]"
                          : "text-[#666666] hover:text-[#252525]"
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={handleBooking}
              className="hidden items-center gap-2 rounded-xl bg-[#303030] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#1e1e1e] lg:inline-flex"
            >
              <CalendarDays size={16} aria-hidden="true" />
              <span>Book Appointment</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#E5E5E5] bg-white p-2 text-[#252525] hover:bg-[#F8F8F8] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div
            id="mobile-navigation-menu"
            className="border-t border-[#E5E5E5] bg-white px-5 py-5 shadow-lg lg:hidden"
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive =
                  currentPage === "reviews"
                    ? link.id === "reviews"
                    : currentPage === "faq"
                      ? link.id === "faq"
                      : activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => handleNavClick(event, link)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive
                          ? "bg-[#F8F8F8] text-[#252525] underline decoration-[#303030] underline-offset-4"
                          : "text-[#666666] hover:bg-[#F8F8F8] hover:text-[#252525]"
                      }`}
                    >
                      <span>{link.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-[#E5E5E5] pt-4">
              <p className="mb-3 text-xs text-[#888888]">
                Consultation: {clinic.doctorName} · {clinic.openingHours} · {clinic.thursdayHours}
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={clinic.telUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-2.5 text-xs font-medium text-[#252525]"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-2.5 text-xs font-medium text-[#252525]"
                >
                  <WhatsAppIcon size={15} className="text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleBooking}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#303030] px-4 py-3 text-sm font-medium text-white hover:bg-[#1e1e1e]"
              >
                <CalendarDays size={17} aria-hidden="true" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
