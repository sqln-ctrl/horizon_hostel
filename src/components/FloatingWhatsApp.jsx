import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { openWhatsApp, defaultInquiryMessage } from "../utils/whatsapp";
import { siteConfig } from "../data/siteConfig";

export default function FloatingWhatsApp() {
  const [blocked, setBlocked] = useState(false);

  function handleClick() {
    const result = openWhatsApp(defaultInquiryMessage);
    setBlocked(result.blocked);
  }

  return (
    <div className="fixed bottom-[18px] right-[18px] md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2">
      {blocked ? (
        <div className="bg-white text-primary text-xs font-medium rounded-[10px] shadow-card-hover border border-border px-3 py-2 max-w-[220px]">
          Popup blocked — message us at {siteConfig.contact.whatsappDisplay}
        </div>
      ) : null}

      <motion.button
        type="button"
        onClick={handleClick}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Chat with us on WhatsApp"
        className="group relative w-14 h-14 rounded-full bg-accent hover:bg-accent-hover text-white flex items-center justify-center shadow-[0_10px_30px_rgba(22,163,74,0.4)]"
      >
        <MessageCircle className="w-7 h-7" aria-hidden="true" />
        <span className="hidden md:block absolute right-full mr-3 whitespace-nowrap bg-primary text-white text-xs font-medium px-3 py-1.5 rounded-[8px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us
        </span>
      </motion.button>
    </div>
  );
}
