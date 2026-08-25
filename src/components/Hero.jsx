import { motion } from "framer-motion";
import { ShieldCheck, Clock, ArrowRight } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import Stats from "./Stats";
import { defaultInquiryMessage } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section id="home" className="relative pt-[128px] pb-16 md:pt-[150px] md:pb-24 bg-surface overflow-hidden">
      <div className="container-page grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block text-xs md:text-sm font-semibold tracking-wide uppercase text-accent bg-accent-light px-3 py-1.5 rounded-full mb-5">
            Most Economical in Lahore
          </span>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-text-secondary bg-white border border-border rounded-full px-3 py-1.5">
              <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
              10+ Years Experience
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-text-secondary bg-white border border-border rounded-full px-3 py-1.5">
              <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
              24/7 Open
            </span>
          </div>

          <h1 className="text-[38px] leading-[1.1] md:text-[64px] font-extrabold text-primary tracking-tight">
            Your Home Away From Home
          </h1>

          <p className="mt-5 text-base md:text-lg text-text-secondary leading-relaxed max-w-xl">
            Premium boys hostel in Lahore — comfortable rooms, modern facilities, and a secure
            environment for students and working professionals.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary text-white px-7 py-4 text-base font-semibold hover:bg-primary-hover transition-colors shadow-card hover:shadow-card-hover"
            >
              Book a Bed
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <WhatsAppButton message={defaultInquiryMessage} size="lg">
              WhatsApp Us
            </WhatsAppButton>
          </div>

          <div className="mt-12 hidden md:block">
            <Stats />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-[20px] overflow-hidden shadow-card-hover border border-border aspect-[6/7] max-w-md mx-auto lg:max-w-none">
            <img
              src="/images/hero/hero.svg"
              alt="Horizon Boys Hostel building and rooms"
              className="w-full h-full object-cover"
              loading="eager"
              fetchpriority="high"
              width="1200"
              height="1400"
            />
          </div>
        </motion.div>

        <div className="md:hidden -mt-2">
          <Stats />
        </div>
      </div>
    </section>
  );
}
