import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Maximize2, X, Camera } from "lucide-react";
import { GALLERY_ITEMS } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Puffs", "Namkeen", "Mixture", "Extruded", "Ready-to-Eat", "Manufacturing"];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gallery-parallax-card").forEach((el, idx) => {
        const speed = idx % 2 === 0 ? -18 : 18;
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [activeCategory, prefersReduced]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF8EC] py-24 text-[#191919] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A81717]/20 bg-[#A81717]/5 px-4 py-1.5">
              <Camera className="h-3.5 w-3.5 text-[#A81717]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A81717]">
                Visual Showcase
              </span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#191919] sm:text-5xl">
              CRISP{" "}
              <span className="font-serif italic text-[#FF7518]">
                Craftsmanship
              </span>{" "}
              GALLERY
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    isSelected
                      ? "bg-[#191919] text-[#FFC928] shadow-lg"
                      : "border border-[#191919]/15 bg-white/75 text-[#191919]/75 hover:border-[#FF7518] hover:text-[#191919]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Masonry-Style Grid */}
        <motion.div layout className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, clipPath: "inset(12% 0% 12% 0% round 24px)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
                exit={{ opacity: 0, scale: 0.92 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxItem(item)}
                data-cursor="VIEW"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxItem(item);
                  }
                }}
                className="gallery-parallax-card group relative cursor-pointer break-inside-avoid overflow-hidden rounded-3xl bg-[#191919] shadow-xl shadow-[#191919]/15"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.aspect === "tall"
                      ? "aspect-[3/4]"
                      : item.aspect === "square"
                      ? "aspect-square"
                      : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#191919]/90 via-[#191919]/25 to-transparent p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC928] text-[#191919] shadow-lg transition-transform duration-300 group-hover:scale-105">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>

                    <div>
                      <span className="inline-block rounded-full bg-[#FF7518] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#191919]">
                        {item.category}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#FFF8EC]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#FFF8EC]/15 bg-[#191919] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#191919]/80 text-[#FFF8EC] transition-colors hover:bg-[#FF7518] hover:text-[#191919]"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[75vh] w-full object-contain bg-[#141414]"
              />
              <div className="flex items-center justify-between border-t border-[#FFF8EC]/10 px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF7518]">
                    {lightboxItem.category}
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#FFF8EC]">
                    {lightboxItem.title}
                  </h4>
                </div>
                <span className="text-xs text-[#FFF8EC]/50">MR Namkeen Production Pvt. Ltd.</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
