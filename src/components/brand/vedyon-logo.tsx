import { cn } from "@/lib/utils";

interface VedyonLogoProps {
  variant?: "full" | "compact" | "monogram";
  /**
   * "surface" matches primary page foreground (--text-primary).
   * "navbar" matches contrasting solid navbar foreground (--nav-text).
   * "monochrome" uses currentColor.
   */
  tone?: "surface" | "navbar" | "monochrome";
  showSubtext?: boolean;
  className?: string;
}

export function VedyonMonogram({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn("w-8 h-8 shrink-0", className)}
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      {/* Architectural high-contrast V glyph */}
      <path
        d="M8.5 9.5H13.4L18.6 24.4L23.5 9.5H27.5L19.7 28.5H16.6L8.5 9.5Z"
        fill="currentColor"
      />
      <line
        x1="7.5"
        y1="9.5"
        x2="14.5"
        y2="9.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <line
        x1="22.5"
        y1="9.5"
        x2="28.5"
        y2="9.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function VedyonLogo({
  variant = "full",
  tone = "surface",
  showSubtext = false,
  className,
}: VedyonLogoProps) {
  const toneClass =
    tone === "navbar"
      ? "text-nav-text"
      : tone === "surface"
      ? "text-text-primary"
      : "text-current";

  if (variant === "monogram") {
    return (
      <span className={cn("inline-flex items-center", toneClass, className)}>
        <VedyonMonogram />
        <span className="sr-only">Vedyon Technologies</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 select-none",
        toneClass,
        className
      )}
    >
      <VedyonMonogram className="w-7 h-7 sm:w-8 sm:h-8" />
      <span className="flex flex-col leading-none">
        <span className="font-wordmark font-bold text-xl sm:text-[1.4rem] tracking-[0.11em] uppercase">
          VEDYON
        </span>
        {showSubtext && variant === "full" && (
          <span className="font-mono text-[0.58rem] tracking-[0.26em] uppercase opacity-75 mt-1">
            TECHNOLOGIES
          </span>
        )}
      </span>
    </span>
  );
}
