import { Home, Mail } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import WhatsAppButton from "./WhatsAppButton";
import { defaultInquiryMessage } from "../utils/whatsapp";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

const links = [
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Facilities", href: "#facilities" },
  { label: "Rooms", href: "#rooms" },
  { label: "Mess", href: "#mess" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container-page py-14 grid md:grid-cols-3 gap-10">
        <div>
          <a href="#home" className="flex items-center gap-2 font-extrabold text-lg mb-4">
            <span className="w-9 h-9 rounded-[10px] bg-white/10 flex items-center justify-center">
              <Home className="w-5 h-5" aria-hidden="true" />
            </span>
            {siteConfig.brand.name}
          </a>
          <p className="text-sm text-white/60 leading-relaxed max-w-xs">
            Providing safe, comfortable &amp; affordable accommodation for students and
            professionals in Lahore since over 10 years.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href={siteConfig.contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Horizon Boys Hostel on Facebook"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Horizon Boys Hostel on Instagram"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              aria-label="Email Horizon Boys Hostel"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/50 mb-4">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/50 mb-4">Get in Touch</h3>
          <WhatsAppButton message={defaultInquiryMessage}>WhatsApp Us</WhatsAppButton>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/50 text-center">
          © {year} {siteConfig.brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
