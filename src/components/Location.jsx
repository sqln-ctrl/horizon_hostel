import { motion } from "framer-motion";
import { MapPin, Clock, Home, Landmark, ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { siteConfig } from "../data/siteConfig";

const infoBlocks = [
  {
    icon: MapPin,
    title: "Address",
    lines: siteConfig.location.addressLines,
  },
  {
    icon: Clock,
    title: "Office / Visiting Hours",
    lines: [siteConfig.location.officeHours],
  },
  {
    icon: Home,
    title: "Hostel",
    lines: [siteConfig.location.hostelHours],
  },
  {
    icon: Landmark,
    title: "Nearby Landmark",
    lines: [siteConfig.location.landmark],
  },
];

export default function Location() {
  return (
    <section id="location" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeader
          label="Location"
          heading="Find Us"
          description="Conveniently located in Model Town with easy access to universities, hospitals, main roads, and everyday essentials."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {infoBlocks.map((block) => (
              <div key={block.title} className="card-base p-6">
                <div className="w-11 h-11 rounded-[12px] bg-accent-light flex items-center justify-center mb-3">
                  <block.icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-primary mb-1.5">{block.title}</h3>
                {block.lines.map((line, i) => (
                  <p key={i} className="text-sm text-text-secondary leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            ))}

            <a
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary text-white px-6 py-4 text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Open in Google Maps
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-[20px] overflow-hidden border border-border shadow-card h-[360px] lg:h-full min-h-[360px]"
          >
            <iframe
              title="Horizon Boys Hostel location map"
              src={siteConfig.location.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
