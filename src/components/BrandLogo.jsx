export default function BrandLogo({ className = "", darkText = false, size = "md" }) {
  const isLarge = size === "lg";

  return (
    <a
      href="#hero"
      className={`group inline-flex items-center gap-3.5 focus:outline-none ${className}`}
      aria-label="MR Namkeen Production Pvt. Ltd. Home"
    >
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#FFC928]/45 bg-[#0E253A] p-[2px] shadow-lg shadow-[#FFC928]/15 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-2 ${
          isLarge ? "h-16 w-16 rounded-2xl" : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      >
        <img
          src={isLarge ? "/images/mr-logo.png" : "/images/mr-logo-icon.png"}
          alt="MR Namkeen Logo"
          className="h-full w-full rounded-[10px] object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            isLarge ? "text-lg sm:text-xl" : "text-base sm:text-lg"
          } ${darkText ? "text-[#191919]" : "text-[#FFF8EC]"}`}
        >
          MR NAMKEEN
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFC928]">
          Production Pvt. Ltd.
        </span>
        {isLarge && (
          <span className="mt-1 font-serif text-[11px] italic text-[#FFF8EC]/70">
            Har Bite Mein Swad..
          </span>
        )}
      </div>
    </a>
  );
}
