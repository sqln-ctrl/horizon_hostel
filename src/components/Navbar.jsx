import { useEffect, useState } from "react";
import { Menu, X, Home } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Facilities", href: "#facilities" },
  { label: "Rooms", href: "#rooms" },
  { label: "Mess", href: "#mess" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_20px_rgba(15,23,42,0.08)]" : ""
      }`}
    >
      <nav className="container-page flex items-center justify-between h-[72px]" aria-label="Primary">
        <a href="#home" className="flex items-center gap-2 font-extrabold text-lg text-primary shrink-0">
          <span className="w-9 h-9 rounded-[10px] bg-primary text-white flex items-center justify-center">
            <Home className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{siteConfig.brand.name}</span>
          <span className="sm:hidden">{siteConfig.brand.shortName}</span>
        </a>

        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-text-primary">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-accent transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-[12px] bg-primary text-white px-5 py-2.5 text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            Book Now
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-primary"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white border-t border-border"
          >
            <ul className="container-page flex flex-col py-4 gap-1 text-base font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="block py-3 border-b border-border/60 text-text-primary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="#booking"
                  onClick={handleNavClick}
                  className="flex items-center justify-center rounded-[12px] bg-primary text-white px-5 py-3 text-sm font-semibold w-full"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
