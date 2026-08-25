import { motion } from "framer-motion";
import { Coffee, UtensilsCrossed, Soup, Wallet, Info } from "lucide-react";
import SectionHeader from "./SectionHeader";
import WhatsAppButton from "./WhatsAppButton";
import { meals } from "../data/meals";
import { mealInquiryMessage } from "../utils/whatsapp";

const iconMap = { Coffee, UtensilsCrossed, Soup, Wallet };

export default function Mess() {
  return (
    <section id="mess" className="section-padding bg-white">
      <div className="container-page">
        <SectionHeader
          label="Optional Service"
          heading="Mess / Meals Facility"
          description="Optional mess service — not compulsory. Choose a plan that suits your routine."
        />

        <div className="max-w-2xl mx-auto -mt-6 mb-10 flex items-start gap-3 bg-warning-light border border-warning/30 rounded-[12px] px-5 py-4">
          <Info className="w-5 h-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-text-primary font-medium">
            Mess charges are completely separate from room rent.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {meals.map((meal, i) => {
            const Icon = iconMap[meal.icon];
            return (
              <motion.div
                key={meal.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative card-base p-6 flex flex-col ${meal.badge ? "ring-2 ring-accent" : ""}`}
              >
                {meal.badge ? (
                  <span className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    {meal.badge}
                  </span>
                ) : null}

                <div className="w-12 h-12 rounded-[12px] bg-accent-light flex items-center justify-center mb-4">
                  {Icon ? <Icon className="w-6 h-6 text-accent" aria-hidden="true" /> : null}
                </div>
                <h3 className="text-lg font-bold text-primary mb-1.5">{meal.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6 flex-1">
                  {meal.description}
                </p>

                <WhatsAppButton message={mealInquiryMessage(meal.title)} variant="outline" className="w-full">
                  {meal.ctaText}
                </WhatsAppButton>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-sm text-text-secondary mt-8 font-medium">
          Mess is optional and charged separately from room rent.
        </p>
      </div>
    </section>
  );
}
