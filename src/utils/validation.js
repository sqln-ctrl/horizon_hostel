import { isValidPakistaniPhone } from "./whatsapp";

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
export const MAX_FILE_SIZE_MB = 5;

export function validateFullName(value) {
  if (!value || !value.trim()) return "Full name is required.";
  if (value.trim().length < 3) return "Please enter your full name.";
  return null;
}

export function validateWhatsAppNumber(value) {
  if (!value || !value.trim()) return "WhatsApp number is required.";
  if (!isValidPakistaniPhone(value)) {
    return "Enter a valid Pakistani number, e.g. 0300-1234567 or +923001234567.";
  }
  return null;
}

export function validateCheckbox(checked) {
  if (!checked) return "Please confirm you understand the booking terms.";
  return null;
}

export function validateFile(file) {
  if (!file) return null; // optional
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only JPG, JPEG, PNG, or WEBP files are allowed.";
  }
  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > MAX_FILE_SIZE_MB) {
    return `File must be smaller than ${MAX_FILE_SIZE_MB}MB.`;
  }
  return null;
}

export function validateMessage(value, { required = false } = {}) {
  if (required && (!value || !value.trim())) return "Message is required.";
  return null;
}
