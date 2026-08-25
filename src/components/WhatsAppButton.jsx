import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

/**
 * A reusable WhatsApp CTA button.
 * variant: "solid" | "outline" | "text"
 */
export default function WhatsAppButton({
  message,
  children = "WhatsApp Us",
  variant = "solid",
  className = "",
  onBlocked,
  size = "md",
}) {
  const sizeClasses = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[12px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent";

  const variantClasses = {
    solid: "bg-accent text-white hover:bg-accent-hover shadow-card hover:shadow-card-hover",
    outline: "bg-white text-accent border border-accent hover:bg-accent-light",
    text: "text-accent hover:text-accent-hover underline-offset-4 hover:underline",
  };

  function handleClick(e) {
    e.preventDefault();
    const result = openWhatsApp(message);
    if (result.blocked && onBlocked) {
      onBlocked(result);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses} ${className}`}
      aria-label={typeof children === "string" ? children : "Message us on WhatsApp"}
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      {children}
    </button>
  );
}
