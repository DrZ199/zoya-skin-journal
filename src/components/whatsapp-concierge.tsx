// ─────────────────────────────────────────────────────────────────────────
// WhatsAppConcierge
// A floating, accessible WhatsApp consultation trigger rendered once in the
// root layout so it persists across every route. Uses the lucide-react
// MessageCircle glyph as a brand-neutral stand-in for the WhatsApp mark.
//
// NOTE: The phone number below is a PLACEHOLDER Pakistani mobile
// (92 300 0000000). Replace WHATSAPP_NUMBER / WHATSAPP_URL with Dr. Zoya's
// real clinic line before going live.
// ─────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = import.meta.env["VITE_CLINIC_WHATSAPP_NUMBER"]?.replace(/\D/g, "") || "923000000000";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Dr. Zoya's team, I would like to enquire about a skin consultation at your clinic.",
)}`;

const conciergeStyles = `
.wa-concierge {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #c9a96a 0%, #b89b5e 60%, #8a7444 100%);
  color: #fdfcf7;
  box-shadow:
    0 6px 20px rgba(184, 155, 94, 0.45),
    0 2px 6px rgba(44, 44, 44, 0.15);
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.wa-concierge:hover,
.wa-concierge:focus-visible {
  transform: translateY(-2px) scale(1.05);
  box-shadow:
    0 10px 28px rgba(184, 155, 94, 0.55),
    0 3px 8px rgba(44, 44, 44, 0.2);
}

.wa-concierge:focus-visible {
  outline: 2px solid #2d4a3e;
  outline-offset: 3px;
}

.wa-concierge__icon {
  position: relative;
  z-index: 2;
  display: inline-flex;
}

.wa-concierge__pulse {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(184, 155, 94, 0.55);
  z-index: 1;
  animation: wa-concierge-pulse 2.6s ease-out infinite;
}

@keyframes wa-concierge-pulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  70% {
    transform: scale(1.85);
    opacity: 0;
  }
  100% {
    transform: scale(1.85);
    opacity: 0;
  }
}

.wa-concierge__label {
  position: absolute;
  right: calc(100% + 0.75rem);
  top: 50%;
  transform: translateY(-50%) translateX(0.5rem);
  white-space: nowrap;
  padding: 0.5rem 0.9rem;
  background: #2d4a3e;
  color: #fdfcf7;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: 0.8rem;
  letter-spacing: 0.02em;
  border-radius: 3px;
  box-shadow: 0 4px 12px rgba(44, 44, 44, 0.22);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.wa-concierge__label::after {
  content: "";
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%);
  border: 5px solid transparent;
  border-left-color: #2d4a3e;
}

.wa-concierge__label.is-visible {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

@media (prefers-reduced-motion: reduce) {
  .wa-concierge__pulse {
    animation: none;
    opacity: 0.35;
  }
  .wa-concierge,
  .wa-concierge__label {
    transition: none;
  }
}

@media (max-width: 480px) {
  .wa-concierge {
    bottom: 1rem;
    right: 1rem;
  }
}
`;

export function WhatsAppConcierge() {
  const [labelVisible, setLabelVisible] = useState(false);

  return (
    <>
      <style>{conciergeStyles}</style>
      <a
        href={WHATSAPP_URL}
        className="wa-concierge"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp — book a skin consultation with Dr. Zoya"
        onMouseEnter={() => setLabelVisible(true)}
        onMouseLeave={() => setLabelVisible(false)}
        onFocus={() => setLabelVisible(true)}
        onBlur={() => setLabelVisible(false)}
      >
        <span className="wa-concierge__pulse" aria-hidden="true" />
        <span className="wa-concierge__icon" aria-hidden="true">
          <MessageCircle size={22} strokeWidth={2} />
        </span>
        <span
          className={`wa-concierge__label${labelVisible ? " is-visible" : ""}`}
          role="tooltip"
        >
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}

export default WhatsAppConcierge;
