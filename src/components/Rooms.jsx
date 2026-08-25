import { motion } from "framer-motion";
import { Users, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import WhatsAppButton from "./WhatsAppButton";
import { rooms, pricingDisclaimer } from "../data/rooms";
import { roomInquiryMessage } from "../utils/whatsapp";

const roomImages = {
  single: "/images/rooms/single-seater.svg",
  two: "/images/rooms/two-seater.svg",
  three: "/images/rooms/three-seater.svg",
  four: "/images/rooms/four-seater.svg",
};

export default function Rooms() {
  return (
    <section id="rooms" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeader label="Rooms & Pricing" heading="Choose Your Room" />

        <div className="text-center -mt-6 mb-10">
          <WhatsAppButton
            message="Hello, I'd like to know the full pricing for all room types at Horizon Boys Hostel."
            variant="outline"
          >
            Get Full Pricing on WhatsApp
          </WhatsAppButton>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, i) => (
            <motion.div
              key={room.type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`relative card-base overflow-hidden flex flex-col ${
                room.badge ? "ring-2 ring-accent" : ""
              }`}
            >
              {room.badge ? (
                <span className="absolute top-4 right-4 z-10 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                  {room.badge}
                </span>
              ) : null}

              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={roomImages[room.type]}
                  alt={room.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-accent" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-primary">{room.title}</h3>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  message={roomInquiryMessage(room.title)}
                  variant="solid"
                  className="w-full"
                >
                  {room.ctaText}
                </WhatsAppButton>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl mx-auto card-base p-6 bg-warning-light border-warning/30">
          <h4 className="text-sm font-bold text-primary mb-2">Pricing Notes</h4>
          <ul className="space-y-1.5">
            {pricingDisclaimer.map((line) => (
              <li key={line} className="text-sm text-text-secondary leading-relaxed">
                • {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
