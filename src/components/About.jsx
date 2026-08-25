import { motion } from "framer-motion";
import { Wallet, ShieldCheck, BadgeCheck, Clock } from "lucide-react";
import SectionHeader from "./SectionHeader";

const features = [
  {
    icon: Wallet,
    title: "Economical Hostel",
    description: "Lahore's economical hostel accommodation with transparent pricing.",
  },
  {
    icon: ShieldCheck,
    title: "10+ Years Experience",
    description: "Trusted hostel management serving residents for more than a decade.",
  },
  {
    icon: BadgeCheck,
    title: "Police-Registered Tenants",
    description: "Tenants are registered according to local requirements.",
  },
  {
    icon: Clock,
    title: "Open 24/7",
    description: "Residents can access the hostel around the clock.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-page">
        <SectionHeader
          label="About Us"
          heading="10+ Years of Trusted Hostel Management"
          description="Horizon Boys Hostel provides safe, clean, and affordable accommodation for students and working professionals in Lahore — backed by over a decade of professional, reliable management."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-base p-6"
            >
              <div className="w-12 h-12 rounded-[12px] bg-accent-light flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-primary mb-1.5">{feature.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
