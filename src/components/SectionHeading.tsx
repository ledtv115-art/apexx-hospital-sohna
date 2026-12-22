import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl";

  return (
    <div className={alignClass}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-secondary text-[11px] font-semibold uppercase tracking-[0.14em] ${
            isDark
              ? "bg-white/10 text-[#66DAD4] border border-white/15"
              : "bg-mint text-teal-deep"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-[#66DAD4]" : "bg-teal-medical"
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.18] tracking-tight ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${
            isDark ? "text-white/80" : "text-slate-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
