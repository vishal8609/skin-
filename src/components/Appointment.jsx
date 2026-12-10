import { useEffect, useRef, useState } from "react";
import {
  X,
  CalendarDays,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { clinic } from "../data/clinic";
import { treatments } from "../data/treatments";
import { buildWhatsAppUrl, whatsappLink } from "../utils/whatsapp";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  treatment: "",
  date: "",
  time: "",
  concern: "",
};

const timeSlots = Array.from({ length: 20 }, (_, index) => {
  const hour = 10 + Math.floor(index / 2);
  const minute = index % 2 === 0 ? "00" : "30";

  return `${hour % 12 || 12}:${minute} ${hour >= 12 ? "PM" : "AM"}`;
});

const thursdayTimeSlots = timeSlots.slice(0, 18);

function getToday() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function AppointmentForm({ onClose, selectedTreatment }) {
  const [form, setForm] = useState({
    ...initialForm,
    treatment: selectedTreatment,
  });
  const [error, setError] = useState("");

  const isThursdaySelected =
    Boolean(form.date) && new Date(`${form.date}T00:00:00`).getDay() === 4;

  const availableTimeSlots = isThursdaySelected ? thursdayTimeSlots : timeSlots;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      if (
        name === "date" &&
        value &&
        new Date(`${value}T00:00:00`).getDay() === 4 &&
        updated.time &&
        !thursdayTimeSlots.includes(updated.time)
      ) {
        updated.time = "";
      }

      return updated;
    });

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.date || form.date < getToday()) {
      setError("Please select a valid appointment date.");
      return;
    }

    const selectedDate = new Date(`${form.date}T00:00:00`);

    if (
      selectedDate.getDay() === 4 &&
      !thursdayTimeSlots.includes(form.time)
    ) {
      setError("On Thursdays, please select a time between 10:00 AM and 6:30 PM.");
      return;
    }

    const whatsappNumber = String(
      clinic.whatsapp || ""
    ).replace(/\D/g, "");

    if (!/^\d{10,15}$/.test(whatsappNumber)) {
      setError("Clinic WhatsApp number is not configured.");
      return;
    }

    const message = [
      "*NEW APPOINTMENT REQUEST*",
      "",
      `*${clinic.name}*`,
      "",
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Treatment: ${form.treatment}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      `Concern: ${form.concern || "Not specified"}`,
      "",
      `Please let me know available slots with ${clinic.doctorName} and consultation fee.`,
      "",
      "Thank you.",
    ].join("\n");

    const url = buildWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");

    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-700 focus:ring-2 focus:ring-neutral-200";

  const labelClass =
    "mb-2 block text-xs font-semibold tracking-wide text-neutral-700";

  return (
    <div className="relative p-6 md:p-9">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment form"
          className="absolute right-4 top-4 rounded-full bg-neutral-100 p-2 text-neutral-600 hover:bg-neutral-200"
        >
          <X size={22} />
        </button>

        {/* Heading */}
        <div className="mb-6 pr-5">

          <div className="mb-4 inline-flex rounded-full border border-neutral-200 bg-neutral-100 px-3 py-2 text-[10px] font-semibold tracking-widest text-neutral-600">
            SKIN AESTHETICS CLINIC · SANGAMNER
          </div>

          <h2
            id="appointment-title"
            className="font-serif text-3xl leading-tight text-neutral-900 md:text-4xl"
          >
            Book In-Clinic Consultation
          </h2>

          <p className="mt-3 text-sm leading-6 text-neutral-600">
            Request an appointment with Dr. Gauri Khandagale.
            The consultation fee and appointment slot will be
            confirmed by the clinic reception.
          </p>

        </div>

        {/* Clinic Timings */}
        <div className="mb-7 flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-100 p-4">

          <Clock
            size={20}
            className="mt-1 shrink-0 text-neutral-600"
          />

          <div>
            <p className="text-sm font-medium text-[#252525]">
              {clinic.openingHours}
            </p>

            <p className="mt-1 text-xs text-[#666666]">
              {clinic.thursdayHours}
            </p>
          </div>

        </div>

        {/* Appointment Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid gap-5 sm:grid-cols-2">

            {/* Full Name */}
            <div>
              <label htmlFor="booking-name" className={labelClass}>
                FULL NAME *
              </label>

              <input
                id="booking-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                autoComplete="name"
                required
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label htmlFor="booking-phone" className={labelClass}>
                MOBILE NUMBER *
              </label>

              <input
                id="booking-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    phone: event.target.value.replace(/\D/g, ""),
                  }))
                }
                className={inputClass}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="booking-email" className={labelClass}>
                EMAIL ADDRESS
              </label>

              <input
                id="booking-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Treatment */}
            <div>
              <label htmlFor="booking-treatment" className={labelClass}>
                TREATMENT / CONCERN *
              </label>

              <select
                id="booking-treatment"
                name="treatment"
                value={form.treatment}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select treatment</option>

                <option value="General Skin Consultation">
                  General Skin Consultation
                </option>

                {treatments.map((treatment) => (
                  <option
                    key={treatment.id}
                    value={treatment.title}
                  >
                    {treatment.title}
                  </option>
                ))}

                <option value="Other">Other</option>
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label htmlFor="booking-date" className={labelClass}>
                PREFERRED DATE *
              </label>

              <input
                id="booking-date"
                name="date"
                type="date"
                min={getToday()}
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Preferred Time */}
            <div>
              <label htmlFor="booking-time" className={labelClass}>
                PREFERRED TIME *
              </label>

              <select
                id="booking-time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select preferred time</option>

                {availableTimeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Additional Concern */}
          <div>
            <label htmlFor="booking-concern" className={labelClass}>
              DESCRIBE YOUR CONCERN (OPTIONAL)
            </label>

            <textarea
              id="booking-concern"
              name="concern"
              rows={3}
              maxLength={500}
              placeholder="Briefly describe your skin or hair concern..."
              value={form.concern}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Privacy Information */}
          <div className="flex items-start gap-3 rounded-xl bg-neutral-100 p-4">

            <ShieldCheck
              size={20}
              className="shrink-0 text-neutral-600"
            />

            <p className="text-xs leading-5 text-neutral-600">
              Your details will be included in a WhatsApp
              message to the clinic. Avoid including sensitive
              medical information. This website does not store
              your appointment details in a database.
            </p>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#303030] px-5 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#1e1e1e]"
          >
            <MessageCircle size={20} />
            SEND REQUEST VIA WHATSAPP
          </button>

          <p className="flex items-center justify-center gap-2 text-center text-xs leading-5 text-[#666666]">
            <CalendarDays size={16} />
            Appointment is subject to clinic confirmation.
          </p>

        </form>

        {/* Footer */}
        <div className="mt-6 border-t border-[#E5E5E5] pt-5 text-center">

          <p className="text-xs text-[#666666]">
            Need assistance? Contact our reception.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-semibold text-[#252525] hover:underline"
          >
            WhatsApp: {clinic.phoneDisplay}
          </a>

        </div>

      </div>
  );
}

export default function Appointment({
  isOpen,
  onClose,
  selectedTreatment = "",
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="appointment-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-2xl overflow-y-auto rounded-3xl border border-[#E5E5E5] bg-white p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {isOpen && (
        <AppointmentForm
          key={selectedTreatment}
          onClose={onClose}
          selectedTreatment={selectedTreatment}
        />
      )}
    </dialog>
  );
}