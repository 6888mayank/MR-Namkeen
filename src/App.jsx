import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig, motion, AnimatePresence, useReducedMotion } from "framer-motion";

import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProductsSection from "./components/ProductsSection";
import ManufacturingSection from "./components/ManufacturingSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import GallerySection from "./components/GallerySection";
import EnquirySection from "./components/EnquirySection";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lenis, setLenis] = useState(null);
  const [preselectedCategory, setPreselectedCategory] = useState("");
  const [showPreloader, setShowPreloader] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, prefersReduced ? 150 : 950);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;

    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenis(lenisInstance);

    lenisInstance.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenisInstance.destroy();
    };
  }, [prefersReduced]);

  const handleEnquireProduct = (categoryName) => {
    setPreselectedCategory(categoryName);
    const el = document.getElementById("enquiry");
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#191919] text-[#FFF8EC]">
        <CustomCursor />

        {/* Smooth Page Entrance Curtain */}
        <AnimatePresence>
          {showPreloader && (
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#191919] px-6 text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center space-y-4"
              >
                <div className="h-28 w-28 overflow-hidden rounded-2xl border border-[#FFC928]/45 bg-[#0E253A] shadow-2xl shadow-[#FFC928]/20">
                  <img
                    src="/images/mr-logo.png"
                    alt="MR Namkeen Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#FFC928]">
                  MR Namkeen Production Pvt. Ltd.
                </p>
                <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#FFF8EC] sm:text-5xl">
                  THE ART OF{" "}
                  <span className="bg-gradient-to-r from-[#FF7518] to-[#FFC928] bg-clip-text text-transparent">
                    CRUNCH.
                  </span>
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar lenisInstance={lenis} />

        <main>
          <HeroSection lenisInstance={lenis} />
          <AboutSection />
          <ProductsSection onEnquireProduct={handleEnquireProduct} />
          <ManufacturingSection />
          <WhyChooseUsSection />
          <GallerySection />
          <EnquirySection preselectedCategory={preselectedCategory} />
        </main>

        <Footer lenisInstance={lenis} />
      </div>
    </MotionConfig>
  );
}
