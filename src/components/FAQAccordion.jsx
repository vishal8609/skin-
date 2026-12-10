import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items, defaultOpenId = "" }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? "border-[#CCCCCC] bg-[#F8F8F8]/70 shadow-sm"
                : "border-[#E5E5E5] bg-white hover:border-[#CCCCCC]"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span
                className={`font-sans text-sm font-semibold sm:text-[15px] ${
                  isOpen ? "text-[#252525]" : "text-[#303030]"
                }`}
              >
                {item.question}
              </span>

              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`shrink-0 text-[#666666] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#252525]" : ""
                }`}
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-[#E5E5E5] bg-white px-5 py-4 text-sm leading-7 text-[#666666] sm:px-6 sm:py-5"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

