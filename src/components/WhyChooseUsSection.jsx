import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Layers,
  Sparkles,
  ShieldCheck,
  Package,
  HeartHandshake,
} from "lucide-react";
import { WHY_CHOOSE_US } from "../data/siteData";

const ICON_MAP = {
  Award,
  Layers,
  Sparkles,
  ShieldCheck,
  Package,
  HeartHandshake,
};

function FeatureCard({ item, index }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50, rx: 0, ry: 0 });

  const Icon = ICON_MAP[item.iconName] || Sparkles;

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const rx = (0.5 - (e.clientY - rect.top) / rect.height) * 10;
    setHoverPos({ x: xPct, y: yPct, rx, ry });
  };

  const handleMouseLeave = () => {
    setHoverPos({ x: 50, y: 50, rx: 0, ry: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200"
    >
      <div
        ref={cardRef}
        data-cursor="QUALITY"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? {}
            : {
                transform: `rotateX(${hoverPos.rx}deg) rotateY(${hoverPos.ry}deg)`,
                transition: "transform 0.2s ease-out",
              }
        }
        className="animated-border-card group relative flex h-full flex-col justify-between rounded-[1.75rem] border border-[#FFF8EC]/10 bg-[#201E1C] p-7 shadow-xl sm:p-8"
      >
        {/* Interactive Cursor Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${hoverPos.x}% ${hoverPos.y}%, rgba(255, 117, 24, 0.16), transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={prefersReduced ? {} : { rotate: 12, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 320, damping: 16 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFF8EC]/15 bg-[#191919] shadow-inner transition-colors duration-300 group-hover:border-[#FFC928]/50"
              style={{ color: item.accent }}
            >
              <Icon className="h-6 w-6" />
            </motion.div>

            <span className="font-display text-3xl font-extrabold text-[#FFF8EC]/10 transition-colors duration-300 group-hover:text-[#FFC928]/35">
              0{index + 1}
            </span>
          </div>

          <h3 className="mt-7 font-display text-xl font-extrabold tracking-tight text-[#FFF8EC] transition-colors duration-300 group-hover:text-[#FFC928]">
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#FFF8EC]/70">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 mt-7 flex items-center gap-2">
          <span
            className="h-1 w-8 rounded-full transition-all duration-500 group-hover:w-16"
            style={{ backgroundColor: item.accent }}
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFF8EC]/40 transition-colors group-hover:text-[#FFF8EC]/80">
            MR Namkeen Standard
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#191919] py-24 text-[#FFF8EC] sm:py-32"
    >
      {/* Background Subtle Radial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#A81717]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFC928]/25 bg-[#FFC928]/10 px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFC928]">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#FFF8EC] sm:text-5xl lg:text-6xl"
          >
            QUALITY IN{" "}
            <span className="bg-gradient-to-r from-[#FFC928] via-[#FF7518] to-[#A81717] bg-clip-text text-transparent">
              EVERY BITE.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 text-base text-[#FFF8EC]/70 sm:text-lg"
          >
            Built on consistent flavor, hygienic manufacturing discipline, and packaging care that protects every crunch.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => (
            <FeatureCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
