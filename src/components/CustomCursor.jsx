import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target.closest("[data-cursor]");
      if (target) {
        setCursorVariant("label");
        setCursorText(target.getAttribute("data-cursor") || "VIEW");
        return;
      }

      const interactive = e.target.closest("a, button, input, select, textarea, [role='button']");
      if (interactive) {
        setCursorVariant("pointer");
        setCursorText("");
        return;
      }

      setCursorVariant("default");
      setCursorText("");
    };

    const handleLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: cursorVariant === "label" ? 84 : cursorVariant === "pointer" ? 44 : 28,
          height: cursorVariant === "label" ? 84 : cursorVariant === "pointer" ? 44 : 28,
          backgroundColor:
            cursorVariant === "label"
              ? "rgba(255, 117, 24, 0.92)"
              : cursorVariant === "pointer"
              ? "rgba(255, 201, 40, 0.18)"
              : "rgba(255, 248, 236, 0.04)",
          borderColor:
            cursorVariant === "label"
              ? "#FFC928"
              : cursorVariant === "pointer"
              ? "#FF7518"
              : "rgba(255, 201, 40, 0.55)",
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {cursorVariant === "label" && cursorText ? (
          <span className="font-display text-[11px] font-bold tracking-widest text-[#191919]">
            {cursorText}
          </span>
        ) : null}
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: cursorVariant === "label" ? 0 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-[#FFC928]"
      />
    </>
  );
}
