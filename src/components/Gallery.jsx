import { useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Lightbox from "./Lightbox";
import { gallery } from "../data/gallery";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeader
          label="Gallery"
          heading="See Our Hostel"
          description="A glimpse of our clean, well-maintained hostel."
        />

        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {gallery.map((item, index) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
              onClick={() => setActiveIndex(index)}
              className="group relative w-full mb-4 break-inside-avoid rounded-[16px] overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-shadow focus-visible:outline-2 focus-visible:outline-accent"
              aria-label={`View ${item.title} in full screen`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <Expand
                  className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
              </div>
              <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs md:text-sm font-medium px-3 py-2 text-left">
                {item.title}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox images={gallery} activeIndex={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
    </section>
  );
}
