import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import MagneticButton from "./MagneticButton";
import { NAV_LINKS } from "../data/siteData";

export default function Navbar({ lenisInstance }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -72, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#FFF8EC]/10 bg-[#191919]/85 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#191919]/80 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[#FFF8EC]/10 bg-[#221F1C]/75 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-[#191919]" : "text-[#FFF8EC]/80 hover:text-[#FFC928]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FFC928] to-[#FF7518]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton
                href="#enquiry"
                onClick={(e) => handleNavClick(e, "#enquiry")}
                className="group gap-2 rounded-full bg-gradient-to-r from-[#A81717] via-[#FF7518] to-[#FFC928] p-[1.5px] shadow-lg shadow-[#FF7518]/20"
              >
                <span className="flex items-center gap-2 rounded-full bg-[#191919] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#FFF8EC] transition-colors duration-300 group-hover:bg-transparent group-hover:text-[#191919]">
                  Partner With Us
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EC]/15 bg-[#221F1C] text-[#FFF8EC] transition-colors hover:border-[#FF7518] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#191919]/98 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="flex items-center justify-between border-b border-[#FFF8EC]/10 py-3.5 font-display text-2xl font-bold text-[#FFF8EC] transition-colors hover:text-[#FFC928]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#FF7518]" />
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FFC928]">
                MR Namkeen Production Pvt. Ltd.
              </p>
              <a
                href="#enquiry"
                onClick={(e) => handleNavClick(e, "#enquiry")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7518] to-[#FFC928] py-3.5 text-sm font-bold uppercase tracking-wider text-[#191919]"
              >
                Business Enquiry
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
