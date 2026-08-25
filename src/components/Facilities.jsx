import { motion } from "framer-motion";
import {
  Wifi, Zap, Bath, Bed, Archive, Droplets, Car, Sparkles, Shirt, Wind, Flame,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { facilities } from "../data/facilities";

const iconMap = { Wifi, Zap, Bath, Bed, Archive, Droplets, Car, Sparkles, Shirt, Wind, Flame };

export default function Facilities() {
  return (
    <section id="facilities" className="section-padding bg-white">
      <div className="container-page">
        <SectionHeader
          label="Facilities"
          heading="Everything Included in Rent"
          description="All essential amenities provided — no extra surprises."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {facilities.map((facility, i) => {
            const Icon = iconMap[facility.icon];
            return (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                className="card-base p-6"
              >
                <div className="w-12 h-12 rounded-[12px] bg-accent-light flex items-center justify-center mb-4">
                  {Icon ? <Icon className="w-6 h-6 text-accent" aria-hidden="true" /> : null}
                </div>
                <h3 className="text-base font-bold text-primary mb-1.5">{facility.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{facility.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
