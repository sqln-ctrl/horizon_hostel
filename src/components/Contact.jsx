import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import QuickMessage from "./QuickMessage";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { siteConfig } from "../data/siteConfig";

const contactBlocks = [
  {
    icon: Phone,
    title: "WhatsApp",
    lines: [siteConfig.contact.whatsappDisplay],
    href: `https://wa.me/${siteConfig.contact.whatsappNumber}`,
  },
  {
    icon: Mail,
    title: "Email",
    lines: [siteConfig.contact.email],
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: FacebookIcon,
    title: "Facebook",
    lines: [siteConfig.contact.facebookHandle],
    href: siteConfig.contact.facebook,
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    lines: [siteConfig.contact.instagramHandle],
    href: siteConfig.contact.instagram,
  },
  {
    icon: MapPin,
    title: "Address",
    lines: siteConfig.location.addressLines,
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: [siteConfig.location.officeHours, `Hostel ${siteConfig.location.hostelHours}`],
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeader
          label="Contact"
          heading="Get in Touch"
          description="Have a question? Message us on WhatsApp — fastest response guaranteed."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-3 grid sm:grid-cols-2 gap-5"
          >
            {contactBlocks.map((block) => {
              const content = (
                <>
                  <div className="w-11 h-11 rounded-[12px] bg-accent-light flex items-center justify-center mb-3">
                    <block.icon className="w-5 h-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-primary mb-1.5">{block.title}</h3>
                  {block.lines.map((line, i) => (
                    <p key={i} className="text-sm text-text-secondary leading-relaxed">
                      {line}
                    </p>
                  ))}
                </>
              );

              return block.href ? (
                <a
                  key={block.title}
                  href={block.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-base p-6 block"
                >
                  {content}
                </a>
              ) : (
                <div key={block.title} className="card-base p-6">
                  {content}
                </div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <QuickMessage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
