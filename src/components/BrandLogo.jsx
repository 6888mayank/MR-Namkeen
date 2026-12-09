export default function BrandLogo({ className = "", darkText = false }) {
  return (
    <a
      href="#hero"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
      aria-label="MR Namkeen Production Pvt. Ltd. Home"
    >
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#A81717] via-[#FF7518] to-[#FFC928] p-[2px] shadow-lg shadow-[#FF7518]/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#191919]">
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 25V11L12.5 19L19 11V25"
              stroke="#FFC928"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23 25V11H28C30.2 11 31.5 12.3 31.5 14.3C31.5 16.3 30.2 17.6 28 17.6H23M27.2 17.6L31.5 25"
              stroke="#FF7518"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="19" cy="6.5" r="2" fill="#A81717" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-extrabold tracking-tight sm:text-lg ${
            darkText ? "text-[#191919]" : "text-[#FFF8EC]"
          }`}
        >
          MR NAMKEEN
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFC928]">
          Production Pvt. Ltd.
        </span>
      </div>
    </a>
  );
}
