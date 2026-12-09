import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const STORY_LINES = [
  {
    text: "At MR Namkeen Production Pvt. Ltd., snack manufacturing is an art of precision, flavor, and texture.",
    highlight: "MR Namkeen Production Pvt. Ltd.",
    accent: "#A81717",
  },
  {
    text: "We specialize in crafting quality-focused ready-to-eat snacks designed for everyday cravings and memorable moments.",
    highlight: "quality-focused ready-to-eat snacks",
    accent: "#FF7518",
  },
  {
    text: "From airy extruded puffs and crispy sev namkeen to bold spice-coated twists, every recipe honors authentic Indian taste.",
    highlight: "authentic Indian taste",
    accent: "#A81717",
  },
  {
    text: "Modern processing lines meet disciplined hygiene so every pack delivers the same unmistakable crunch.",
    highlight: "unmistakable crunch",
    accent: "#FF7518",
  },
];

function HighlightedText({ text, highlight, accent }) {
  if (!highlight || !text.includes(highlight)) return text;
  const parts = text.split(highlight);
  return (
    <>
      {parts[0]}
      <span
        className="story-highlight relative inline font-bold underline decoration-[#FF7518]/35 decoration-4 underline-offset-4 transition-colors duration-500"
        data-accent={accent}
      >
        {highlight}
      </span>
      {parts[1]}
    </>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      // Line-by-line reveal on scroll
      gsap.fromTo(
        ".about-story-line",
        { y: 36, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.18,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-story-container",
            start: "top 78%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );

      // Highlight color shift animation on scroll
      gsap.utils.toArray(".story-highlight").forEach((el) => {
        const accent = el.getAttribute("data-accent") || "#FF7518";
        gsap.fromTo(
          el,
          { color: "#191919" },
          {
            color: accent,
            duration: 0.6,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "top 45%",
              scrub: true,
            },
          }
        );
      });

      // Right-side snack image parallax
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { y: 50 },
          {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF8EC] py-24 text-[#191919] sm:py-32"
    >
      {/* Animated Decorative Background Shapes */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? {} : { rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-[#FF7518]/20"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? {} : { scale: [1, 1.12, 1], y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-gradient-to-tr from-[#FFC928]/25 to-[#FF7518]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Line-by-line Scroll Storytelling */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#A81717]/20 bg-[#A81717]/5 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#A81717]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A81717]">
              Our Story & Craft
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#191919] sm:text-5xl lg:text-[3.35rem]"
          >
            More Than Snacks.{" "}
            <span className="font-serif italic text-[#A81717]">
              It&apos;s a Passion for Taste.
            </span>
          </motion.h2>

          <div className="about-story-container mt-10 space-y-6 border-l-2 border-[#FF7518]/40 pl-6">
            {STORY_LINES.map((line, index) => (
              <p
                key={index}
                className="about-story-line text-lg leading-relaxed text-[#191919]/85 sm:text-xl"
              >
                <HighlightedText
                  text={line.text}
                  highlight={line.highlight}
                  accent={line.accent}
                />
              </p>
            ))}
          </div>

          {/* Brand Pillars Pill Row (no invented metrics) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {[
              "Quality-Focused Manufacturing",
              "Ready-to-Eat Excellence",
              "Consistent Crunch & Flavour",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#191919]/15 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#191919] shadow-sm"
              >
                {pill}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: Parallax Snack Craft Visual */}
        <div className="relative lg:col-span-6">
          <div ref={imageWrapRef} className="relative mx-auto max-w-lg">
            {/* Offset Accent Frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-full w-full rounded-[2rem] border-2 border-[#FF7518]/45 bg-gradient-to-br from-[#FFC928]/20 to-transparent"
            />

            <div className="relative overflow-hidden rounded-[2rem] bg-[#191919] shadow-2xl shadow-[#191919]/25">
              <img
                src="/images/about-craft.jpg"
                alt="Golden sev, boondi, roasted peanuts, and vibrant Indian spices showcasing snack craftsmanship"
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191919]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#FFF8EC]/20 bg-[#191919]/80 p-4 text-[#FFF8EC] backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC928]">
                  Crafted with Care
                </p>
                <p className="mt-1 text-sm text-[#FFF8EC]/90">
                  Selected spices, crisp grains, and balanced roasting in every batch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
