import { siteConfig } from "../data/siteConfig";

/**
 * Normalizes common Pakistani phone number formats into international
 * format without a leading "+" (e.g. 923001234567), suitable for wa.me links.
 * Accepts: 0300-1234567, 03001234567, +923001234567, 923001234567
 */
export function normalizePakistaniPhone(rawInput) {
  if (!rawInput) return "";
  const digits = rawInput.replace(/\D/g, "");

  if (digits.startsWith("92") && digits.length === 12) {
    return digits;
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return `92${digits.slice(1)}`;
  }
  if (digits.length === 10 && digits.startsWith("3")) {
    return `92${digits}`;
  }
  // Fallback: return digits as-is; validation should catch malformed input
  return digits;
}

export function isValidPakistaniPhone(rawInput) {
  const normalized = normalizePakistaniPhone(rawInput);
  // Expect 92 followed by 10 digits, starting with 3 (mobile)
  return /^923\d{9}$/.test(normalized);
}

/**
 * Builds a wa.me URL with a pre-filled, URL-encoded message.
 */
export function buildWhatsAppUrl(message, number = siteConfig.contact.whatsappNumber) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function openWhatsApp(message, number = siteConfig.contact.whatsappNumber) {
  const url = buildWhatsAppUrl(message, number);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    // Popup blocked fallback
    return { blocked: true, url, number: siteConfig.contact.whatsappDisplay };
  }
  return { blocked: false, url };
}

export const defaultInquiryMessage =
  "Hello, I am interested in booking a bed at Horizon Boys Hostel. Please share the available rooms and current pricing.";

export function roomInquiryMessage(roomTitle) {
  return `Hello, I am interested in the ${roomTitle} at Horizon Boys Hostel. Please share the current price and availability.`;
}

export function mealInquiryMessage(mealTitle) {
  return `Hello, I would like to know the menu and price for the ${mealTitle} plan at Horizon Boys Hostel.`;
}

export function buildBookingMessage({
  fullName,
  whatsappNumber,
  roomType,
  moveInDate,
  occupation,
  message,
}) {
  const lines = [
    "New Booking Inquiry — Horizon Boys Hostel",
    "",
    `Name: ${fullName || "-"}`,
    `WhatsApp: ${whatsappNumber || "-"}`,
    roomType ? `Room Type: ${roomType}` : null,
    moveInDate ? `Expected Move-in: ${moveInDate}` : null,
    occupation ? `Occupation: ${occupation}` : null,
    message ? `Message: ${message}` : null,
  ].filter(Boolean);
  return lines.join("\n");
}

export function buildQuickMessage({ name, whatsappNumber, message }) {
  return [
    "Quick Message — Horizon Boys Hostel",
    "",
    `Name: ${name || "-"}`,
    `WhatsApp: ${whatsappNumber || "-"}`,
    `Message: ${message || "-"}`,
  ].join("\n");
}
