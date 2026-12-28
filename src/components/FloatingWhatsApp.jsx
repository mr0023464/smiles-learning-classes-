"use client";

import { INSTITUTE_INFO } from "../lib/coachingData";
import { trackEvent } from "../lib/analytics";

export default function FloatingWhatsApp() {
  const message = encodeURIComponent(
    "Hello Smile's Learning Classes! I would like to enquire about admissions and batch timings."
  );
  const href = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      onClick={() => trackEvent("whatsapp_click", "floating_button")}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-600 hover:scale-105 transition"
    >
      <span className="text-lg leading-none">💬</span>
      <span className="hidden sm:inline">Enquire on WhatsApp</span>
    </a>
  );
}
