import { clinic } from "../data/clinic";
import { whatsappLink } from "../utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./SocialIcons";

export default function WhatsAppButton() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {/* Floating Instagram Button */}
      <a
        href={clinic.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Skin Aesthetics Clinic on Instagram"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] text-white shadow-lg hover:scale-105 hover:shadow-xl sm:h-12 sm:w-12"
      >
        <InstagramIcon size={21} />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Skin Aesthetics Clinic on WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-medium text-white shadow-lg hover:scale-[1.03] hover:bg-[#1ebe5d] hover:shadow-xl sm:px-5 sm:py-3 sm:text-sm"
      >
        <WhatsAppIcon size={18} className="shrink-0" />
        <span>Chat with Clinic</span>
      </a>
    </div>
  );
}
