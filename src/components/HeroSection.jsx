import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "./MagneticButton";

const SPICE_PARTICLES = [
  { top: "16%", left: "10%", size: 8, color: "#FFC928", delay: 0, duration: 5.5 },
  { top: "28%", left: "86%", size: 10, color: "#FF7518", delay: 0.8, duration: 6.2 },
  { top: "72%", left: "14%", size: 6, color: "#A81717", delay: 1.4, duration: 5.0 },
  { top: "64%", left: "88%", size: 9, color: "#FFC928", delay: 0.4, duration: 6.8 },
  { top: "42%", left: "6%", size: 7, color: "#FF7518", delay: 1.9, duration: 5.8 },
  { top: "18%", left: "62%", size: 5, color: "#FFF8EC", delay: 1.1, duration: 4.8 },
  { top: "82%", left: "72%", size: 7, color: "#FF7518", delay: 0.6, duration: 6.4 },
];

export default function HeroSection({ lenisInstance }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const centerVisualX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const centerVisualY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const floatLeftX = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const floatLeftY = useTransform(smoothY, [-0.5, 0.5], [20, -20]);
  const floatRightX = useTransform(smoothX, [-0.5, 0.5], [-34, 34]);
  const floatRightY = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);

  useEffect(() => {
    if (prefersReduced) return;
    const handleMouseMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, prefersReduced]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { offset: -72, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const headlineWords = ["THE", "ART", "OF", "CRUNCH."];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#191919] pt-24"
    >
      {/* Animated Cinematic Gradient Background */}
      <div
        aria-hidden="true"
        className="animate-gradient-shift pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            "radial-gradient(circle at 18% 22%, rgba(168,23,23,0.45), transparent 45%), radial-gradient(circle at 82% 30%, rgba(255,117,24,0.28), transparent 45%), radial-gradient(circle at 50% 80%, rgba(255,201,40,0.16), transparent 50%), linear-gradient(135deg, #191919 0%, #241311 50%, #191919 100%)",
        }}
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-50" />

      {/* Floating Spice & Crunch Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SPICE_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              prefersReduced
                ? { opacity: 0.45, scale: 1 }
                : {
                    opacity: [0.25, 0.8, 0.25],
                    y: [0, -28, 0],
                    x: [0, idx % 2 === 0 ? 12 : -12, 0],
                    scale: [0.9, 1.25, 0.9],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 18px ${p.color}`,
            }}
            className="absolute rounded-full blur-[0.5px]"
          />
        ))}
      </div>

      {/* Floating Background Snack Visuals (Puffs & Extruded) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? {} : { x: floatLeftX, y: floatLeftY }}
        initial={{ opacity: 0, x: -90, rotate: -14 }}
        animate={{ opacity: 0.88, x: 0, rotate: -6 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        className="pointer-events-none absolute -left-16 top-28 z-10 hidden w-56 md:block lg:-left-8 lg:w-72"
      >
        <div className="animate-float-slow relative overflow-hidden rounded-3xl border border-[#FFC928]/20 shadow-2xl shadow-black/70">
          <img
            src="/images/hero-puffs-float.jpg"
            alt=""
            className="h-52 w-full object-cover opacity-90 mix-blend-lighten lg:h-64"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#191919]/80 via-transparent to-[#FF7518]/15" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={prefersReduced ? {} : { x: floatRightX, y: floatRightY }}
        initial={{ opacity: 0, x: 90, rotate: 16 }}
        animate={{ opacity: 0.88, x: 0, rotate: 8 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
        className="pointer-events-none absolute -right-14 bottom-28 z-10 hidden w-56 md:block lg:-right-6 lg:w-72"
      >
        <div className="animate-float-reverse relative overflow-hidden rounded-3xl border border-[#FF7518]/25 shadow-2xl shadow-black/70">
          <img
            src="/images/hero-extruded-float.jpg"
            alt=""
            className="h-52 w-full object-cover opacity-90 mix-blend-lighten lg:h-64"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-[#191919]/80 via-transparent to-[#A81717]/20" />
        </div>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Typography & CTAs */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FFC928]/30 bg-[#261E1A]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC928]">
              MR Namkeen Production Pvt. Ltd.
            </span>
          </motion.div>

          {/* Staggered Headline Reveal */}
          <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#FFF8EC] sm:text-6xl md:text-7xl xl:text-[5.25rem]">
            {headlineWords.map((word, index) => (
              <span key={word} className="mr-3 inline-block overflow-hidden py-1 sm:mr-4">
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.14 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    word === "CRUNCH."
                      ? "bg-gradient-to-r from-[#FFC928] via-[#FF7518] to-[#A81717] bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-lg font-normal leading-relaxed text-[#FFF8EC]/80 sm:text-xl lg:mx-0"
          >
            Crafting Delicious Moments Through Quality Snacks Manufacturing.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8EC]/55 lg:mx-0"
          >
            From crispy corn puffs and classic namkeen to fiery extruded twists and wholesome mixtures—engineered with hygiene, precision, and authentic Indian flavour.
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <MagneticButton
              onClick={() => scrollToSection("products")}
              data-cursor="EXPLORE"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7518] via-[#FF7518] to-[#FFC928] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#191919] shadow-xl shadow-[#FF7518]/30 hover:shadow-2xl hover:shadow-[#FFC928]/40"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Explore Our Snacks
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection("enquiry")}
              data-cursor="CONNECT"
              className="group rounded-full border border-[#FFF8EC]/25 bg-[#FFF8EC]/5 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#FFF8EC] backdrop-blur-md transition-colors hover:border-[#FFC928] hover:bg-[#FFC928]/10 hover:text-[#FFC928]"
            >
              Business Enquiry
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Centerpiece Assorted Crispy Snacks Visual */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <motion.div
            style={prefersReduced ? {} : { x: centerVisualX, y: centerVisualY }}
            initial={{ opacity: 0, scale: 0.86, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl"
          >
            {/* Ambient Glow Halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#A81717]/40 via-[#FF7518]/30 to-[#FFC928]/30 blur-3xl"
            />

            {/* Main Hero Visual Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#FFF8EC]/15 bg-[#1F1B18] shadow-[0_40px_90px_-15px_rgba(0,0,0,0.9)]">
              <img
                src="/images/hero-snacks.jpg"
                alt="Assorted crispy Indian snacks including masala puffs, namkeen sev, mixture, and extruded corn twists"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191919]/85 via-transparent to-transparent" />

              {/* Editorial Floating Caption Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-[#FFF8EC]/15 bg-[#191919]/80 px-4 py-3 backdrop-blur-md"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC928]">
                    Signature Portfolio
                  </p>
                  <p className="font-display text-sm font-bold text-[#FFF8EC] sm:text-base">
                    Puffs • Namkeen • Mixture • Extruded
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF7518]/20 text-xs font-extrabold text-[#FFC928]">
                  05
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator + Kinetic Marquee */}
      <div className="relative z-20 mt-4">
        <div className="mb-5 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="group flex flex-col items-center gap-2 text-[#FFF8EC]/60 transition-colors hover:text-[#FFC928]"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
              Scroll to Discover
            </span>
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-[#FFF8EC]/25 p-1.5 group-hover:border-[#FFC928]">
              <motion.span
                animate={prefersReduced ? {} : { y: [0, 12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-1.5 rounded-full bg-[#FF7518]"
              />
            </span>
            <ArrowDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-y-1" />
          </button>
        </div>

        {/* Continuous Brand Marquee */}
        <div className="overflow-hidden border-y border-[#FFF8EC]/10 bg-[#211B18]/80 py-3 backdrop-blur-sm">
          <div className="animate-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.25em] text-[#FFF8EC]/70">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-8">
                <span className="text-[#FFC928]">THE ART OF CRUNCH</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7518]" />
                <span>PUFFS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#A81717]" />
                <span>NAMKEEN</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFC928]" />
                <span>MIXTURE</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7518]" />
                <span>KURKURE-STYLE EXTRUDED SNACKS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#A81717]" />
                <span>READY-TO-EAT SNACKS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFC928]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
