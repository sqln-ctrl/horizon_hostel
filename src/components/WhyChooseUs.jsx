import { motion } from "framer-motion";
import { ShieldCheck, Award, Tag, Clock3 } from "lucide-react";
import SectionHeader from "./SectionHeader";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Police Registration of Tenants",
    description:
      "Every tenant is registered according to our hostel's legal and security process, keeping the environment safe and accountable for everyone.",
  },
  {
    icon: Award,
    title: "10+ Years of Experience",
    description:
      "We've managed this hostel for over a decade, giving residents the reliability and consistency that only long-running management can offer.",
  },
  {
    icon: Tag,
    title: "Fixed Prices — No Negotiations",
    description:
      "Transparent, upfront pricing with no hidden charges or last-minute surprises — what we quote is what you pay.",
  },
  {
    icon: Clock3,
    title: "Open 24/7 — Always Accessible",
    description:
      "Residents can come and go at any time, day or night, without restrictive curfews or access issues.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-page">
        <SectionHeader
          label="Why Choose Us"
          heading="Professional & Legally Compliant"
          dark
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-5 bg-white/5 border border-white/10 rounded-[16px] p-6"
            >
              <div className="w-12 h-12 shrink-0 rounded-[12px] bg-accent flex items-center justify-center">
                <reason.icon className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1.5">{reason.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
