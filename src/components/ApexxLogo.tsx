import React from "react";

interface ApexxLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

/**
 * Original minimal healthcare emblem for Apexx Hospital Sohna:
 * An abstract architectural "A" crest framing a balanced medical cross
 * with a medical teal care accent.
 */
export function ApexxLogo({ variant = "dark", compact = false }: ApexxLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="11"
          fill={isLight ? "#FFFFFF" : "#17345C"}
          fillOpacity={isLight ? 0.12 : 1}
          stroke={isLight ? "#FFFFFF" : "#17345C"}
          strokeOpacity={isLight ? 0.28 : 0.1}
          strokeWidth="1.5"
        />
        {/* Abstract interlocking precision apex chevron */}
        <path
          d="M11 28L18.2 11.8C18.9 10.2 21.1 10.2 21.8 11.8L29 28"
          stroke={isLight ? "#FFFFFF" : "#EDF5FA"}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Balanced medical care cross centered cleanly */}
        <rect x="18.3" y="18.5" width="3.4" height="10" rx="1.2" fill="#159B95" />
        <rect x="15" y="21.8" width="10" height="3.4" rx="1.2" fill="#159B95" />
        <circle cx="20" cy="11.5" r="2" fill={isLight ? "#4FD1C5" : "#159B95"} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg sm:text-[19px] font-extrabold tracking-[0.04em] ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          APEXX{" "}
          <span className={isLight ? "text-[#5ED4CE]" : "text-teal-medical"}>
            HOSPITAL
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 font-secondary text-[10px] font-semibold uppercase tracking-[0.22em] ${
              isLight ? "text-white/75" : "text-slate-muted"
            }`}
          >
            Sohna • Haryana
          </span>
        )}
      </span>
    </span>
  );
}
