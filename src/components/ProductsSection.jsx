import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { PRODUCTS } from "../data/siteData";

function ProductCard3D({ product, index, onHoverStart, onHoverEnd, onSelect }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;
    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
    onHoverEnd();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`perspective-1200 ${
        index < 2 ? "lg:col-span-6" : "lg:col-span-4"
      } ${index === 4 ? "md:col-span-2 lg:col-span-4" : ""}`}
    >
      <div
        ref={cardRef}
        data-cursor="EXPLORE"
        onMouseEnter={() => onHoverStart(product)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(product);
          }
        }}
        style={
          prefersReduced
            ? {}
            : {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 0.18s ease-out",
              }
        }
        className="preserve-3d group relative flex h-full min-h-[430px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border border-[#FFF8EC]/12 bg-[#221F1D] shadow-2xl transition-colors duration-500 hover:border-[#FFC928]/45"
      >
        {/* Dynamic Cursor Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,201,40,0.16), transparent 55%)`,
          }}
        />

        {/* Floating Decorative Particle Dots Inside Card */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-16 z-20 h-3 w-3 rounded-full opacity-0 transition-all duration-500 group-hover:-translate-y-2 group-hover:opacity-90"
          style={{ backgroundColor: product.accentColor, boxShadow: `0 0 16px ${product.accentColor}` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-36 right-12 z-20 h-2 w-2 rounded-full bg-[#FFF8EC] opacity-0 transition-all duration-700 group-hover:translate-y-2 group-hover:opacity-70"
        />

        {/* Product Image with Smooth Hover Zoom */}
        <div className="relative h-64 w-full overflow-hidden sm:h-72">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#221F1D] via-[#221F1D]/20 to-transparent" />

          {/* Top Floating Number & Badge */}
          <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
            <span
              className="rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#191919] shadow-md"
              style={{ backgroundColor: product.accentColor }}
            >
              {product.badge}
            </span>
            <span className="font-display text-2xl font-extrabold text-[#FFF8EC]/80 drop-shadow">
              {product.number}
            </span>
          </div>
        </div>

        {/* Content Block */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <motion.h3
              className="font-display text-2xl font-extrabold tracking-tight text-[#FFF8EC] transition-colors duration-300 group-hover:text-[#FFC928] sm:text-3xl"
            >
              {product.name}
            </motion.h3>
            <p className="mt-1.5 text-sm font-semibold text-[#FF7518]">{product.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#FFF8EC]/70">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#FFF8EC]/10 pt-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFF8EC]/60 transition-colors group-hover:text-[#FFF8EC]">
              Explore Varieties
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EC]/20 bg-[#191919] text-[#FFC928] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFC928] group-hover:bg-[#FFC928] group-hover:text-[#191919]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductsSection({ onEnquireProduct }) {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#191919] py-24 text-[#FFF8EC] transition-colors duration-700 sm:py-32"
    >
      {/* Dynamic Ambient Background Color Shift on Product Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: hoveredProduct
            ? `radial-gradient(circle at 50% 35%, ${hoveredProduct.bgTint}, transparent 68%)`
            : "radial-gradient(circle at 50% 35%, rgba(255, 117, 24, 0.08), transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF7518]/30 bg-[#FF7518]/10 px-4 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFC928]">
                Product Portfolio
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#FFF8EC] sm:text-5xl lg:text-6xl"
            >
              OUR WORLD OF{" "}
              <span className="bg-gradient-to-r from-[#FFC928] via-[#FF7518] to-[#A81717] bg-clip-text text-transparent">
                CRUNCH
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-[#FFF8EC]/65 sm:text-base"
          >
            Five specialized snack categories crafted at scale for distributors, retail partners, and snack lovers across India.
          </motion.p>
        </div>

        {/* 5 Product Cards Grid: 2 featured (6+6) on top row, 3 cards (4+4+4) on second row */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
          {PRODUCTS.map((product, index) => (
            <ProductCard3D
              key={product.id}
              product={product}
              index={index}
              onHoverStart={setHoveredProduct}
              onHoverEnd={() => setHoveredProduct(null)}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {/* Interactive Product Detail Modal (Corporate Spec View - Non-E-Commerce) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[2rem] border border-[#FFF8EC]/15 bg-[#201D1B] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#191919]/80 text-[#FFF8EC] transition-colors hover:bg-[#FF7518] hover:text-[#191919]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative md:col-span-5">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-64 w-full object-cover md:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201D1B]/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#201D1B]/50" />
              </div>

              <div className="p-6 sm:p-8 md:col-span-7">
                <span
                  className="inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#191919]"
                  style={{ backgroundColor: selectedProduct.accentColor }}
                >
                  {selectedProduct.badge}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#FFF8EC] sm:text-3xl">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#FF7518]">
                  {selectedProduct.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#FFF8EC]/75">
                  {selectedProduct.description}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFC928]">
                    Signature Varieties
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProduct.formats.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#FFF8EC]/15 bg-[#191919] px-3 py-1 text-xs font-medium text-[#FFF8EC]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {selectedProduct.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-[#FFF8EC]/80">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedProduct.name;
                      setSelectedProduct(null);
                      onEnquireProduct?.(cat);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7518] to-[#FFC928] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#191919] transition-transform hover:scale-105"
                  >
                    Enquire About {selectedProduct.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
