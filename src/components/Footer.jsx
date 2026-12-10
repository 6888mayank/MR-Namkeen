import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, Youtube, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS, PRODUCTS } from "../data/siteData";

const SOCIAL_LINKS = [
  { name: "LinkedIn", Icon: Linkedin, href: "#enquiry" },
  { name: "Instagram", Icon: Instagram, href: "#gallery" },
  { name: "Facebook", Icon: Facebook, href: "#about" },
  { name: "YouTube", Icon: Youtube, href: "#manufacturing" },
];

export default function Footer({ lenisInstance }) {
  const scrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#FFF8EC]/10 bg-[#141312] pt-20 pb-10 text-[#FFF8EC]">
      {/* Subtle Top Gradient Bar */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-[#A81717] via-[#FF7518] to-[#FFC928]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FFF8EC]/65">
              MR Namkeen Production Pvt. Ltd. is dedicated to manufacturing quality-focused, hygienically crafted ready-to-eat Indian snacks—blending authentic recipes with modern crunch.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ name, Icon, href }) => (
                <motion.a
                  key={name}
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  aria-label={name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EC]/15 bg-[#1F1D1B] text-[#FFF8EC]/75 transition-colors hover:border-[#FF7518] hover:bg-[#FF7518] hover:text-[#191919]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFC928]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#FFF8EC]/70 transition-colors hover:text-[#FF7518]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFC928]">
              Product Categories
            </h3>
            <ul className="mt-5 space-y-3">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href="#products"
                    onClick={(e) => scrollTo(e, "#products")}
                    className="group inline-flex items-center gap-2 text-sm text-[#FFF8EC]/70 transition-colors hover:text-[#FFC928]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-150"
                      style={{ backgroundColor: product.accentColor }}
                    />
                    <span>{product.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFC928]">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#FFF8EC]/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7518]" />
                <span>Phulwari Sharif Nagar Parishad, Tola Nayatola, Patna Sadar - 801505, Bihar</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <a
                  href="tel:+917903384141"
                  className="transition-colors hover:text-[#FFC928]"
                >
                  +91 7903384141
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#FF7518]" />
                <a
                  href="mailto:mansooralam176@gmail.com"
                  className="break-all transition-colors hover:text-[#FF7518]"
                >
                  mansooralam176@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#FFF8EC]/10 pt-8 text-xs text-[#FFF8EC]/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} MR Namkeen Production Pvt. Ltd. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em] text-[#FFC928]/70">
            The Art of Crunch
          </p>
        </div>
      </div>
    </footer>
  );
}
