import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Wheat, Sliders, Flame, ShieldCheck, PackageCheck } from "lucide-react";
import { MANUFACTURING_STAGES } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Wheat,
  Sliders,
  Flame,
  ShieldCheck,
  PackageCheck,
};

export default function ManufacturingSection() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const totalScrollWidth = Math.max(0, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -totalScrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${Math.max(1800, totalScrollWidth * 1.15)}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${progress})`;
            }
            const idx = Math.min(
              MANUFACTURING_STAGES.length - 1,
              Math.floor(progress * MANUFACTURING_STAGES.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        horizontalTween.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced]);

  const currentStage = MANUFACTURING_STAGES[activeIndex] || MANUFACTURING_STAGES[0];

  return (
    <section
      id="manufacturing"
      ref={containerRef}
      style={{ backgroundColor: currentStage.bgColor }}
      className="relative overflow-hidden py-20 text-[#FFF8EC] transition-colors duration-700 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 75% 30%, ${currentStage.accent}24, transparent 55%)`,
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFC928]/30 bg-[#FFF8EC]/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF7518]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFC928]">
                Industrial Precision
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#FFF8EC] sm:text-5xl">
              FROM INGREDIENTS TO{" "}
              <span className="bg-gradient-to-r from-[#FFC928] to-[#FF7518] bg-clip-text text-transparent">
                PERFECTION
              </span>
            </h2>
          </div>

          {/* Stage Pills Indicator */}
          <div className="flex flex-wrap items-center gap-2">
            {MANUFACTURING_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-[#FFC928] text-[#191919] shadow-lg shadow-[#FFC928]/25"
                      : "border border-[#FFF8EC]/15 bg-[#FFF8EC]/5 text-[#FFF8EC]/65 hover:border-[#FF7518]"
                  }`}
                >
                  {stage.step}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Connecting Line (Fills as User Scrolls on Desktop) */}
        <div className="relative mt-8 hidden h-[3px] w-full overflow-hidden rounded-full bg-[#FFF8EC]/15 lg:block">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-[#A81717] via-[#FF7518] to-[#FFC928]"
          />
        </div>
      </div>

      {/* Horizontal Track (Desktop Pinned) / Stacked Timeline (Mobile & Tablet) */}
      <div className="relative z-10 mt-10 lg:mt-12">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:gap-10 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {MANUFACTURING_STAGES.map((stage, index) => {
            const Icon = ICON_MAP[stage.iconName] || ShieldCheck;
            const isActivated = index <= activeIndex;

            return (
              <motion.article
                key={stage.step}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] border transition-all duration-500 lg:w-[540px] lg:shrink-0 ${
                  isActivated
                    ? "border-[#FFC928]/45 bg-[#221E1B]/95 shadow-2xl shadow-black/60"
                    : "border-[#FFF8EC]/10 bg-[#1E1B18]/75 opacity-80"
                }`}
              >
                {/* Factory Photography with Subtle Zoom */}
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <img
                    src={stage.image}
                    alt={`${stage.step} - ${stage.title}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221E1B] via-[#221E1B]/30 to-transparent" />

                  {/* Stage Number & Animated Icon */}
                  <div className="absolute left-6 right-6 top-5 flex items-center justify-between">
                    <span
                      className="rounded-full px-4 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-[#191919]"
                      style={{ backgroundColor: stage.accent }}
                    >
                      Stage {stage.step}
                    </span>

                    <motion.div
                      animate={
                        isActivated && !prefersReduced
                          ? { scale: [1, 1.12, 1], rotate: [0, 6, 0] }
                          : {}
                      }
                      transition={{ duration: 0.6 }}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FFF8EC]/20 bg-[#191919]/85 text-[#FFC928] backdrop-blur-md"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                  </div>
                </div>

                {/* Stage Copy */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-[0.2em]"
                      style={{ color: stage.accent }}
                    >
                      {stage.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-[#FFF8EC] sm:text-[1.65rem]">
                      {stage.step} – {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#FFF8EC]/75">
                      {stage.description}
                    </p>
                  </div>

                  {/* Step Progress Bar inside card */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#FFF8EC]/10">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: isActivated ? "100%" : "25%",
                          backgroundColor: stage.accent,
                        }}
                      />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFF8EC]/50">
                      {stage.step}/05
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
