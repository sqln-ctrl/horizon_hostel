import { motion } from "framer-motion";

export default function SectionHeader({ label, heading, description, align = "center", dark = false }) {
  const alignClass = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col ${alignClass} max-w-2xl ${align === "center" ? "mx-auto" : ""} mb-10 md:mb-14`}
    >
      {label ? (
        <span
          className={`inline-block text-xs md:text-sm font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-4 ${
            dark ? "text-accent bg-white/10" : "text-accent bg-accent-light"
          }`}
        >
          {label}
        </span>
      ) : null}
      <h2
        className={`text-[30px] leading-tight md:text-[44px] font-extrabold tracking-tight ${
          dark ? "text-white" : "text-primary"
        }`}
      >
        {heading}
      </h2>
      {description ? (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${dark ? "text-white/70" : "text-text-secondary"}`}>
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
