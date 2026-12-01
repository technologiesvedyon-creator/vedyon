/**
 * Art-directed architectural & systems geometry visuals.
 * Designed specifically for Vedyon Technologies without generic SaaS or cliché stock tropes.
 */

export function HeroArchitecturalVisual() {
  return (
    <div className="relative w-full aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/4.6] border border-border bg-bg-elevated overflow-hidden">
      {/* Subtle architectural elevation & modular grid */}
      <svg
        viewBox="0 0 640 740"
        fill="none"
        role="img"
        aria-label="Architectural geometric elevation representing scalable digital foundations"
        className="w-full h-full object-cover"
      >
        <defs>
          <pattern
            id="vedyon-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Base grid */}
        <rect width="640" height="740" fill="url(#vedyon-grid)" />

        {/* Architectural colonnade / structural monoliths */}
        <rect
          x="72"
          y="88"
          width="496"
          height="564"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Vertical structural bays */}
        <line
          x1="196"
          y1="88"
          x2="196"
          y2="652"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <line
          x1="320"
          y1="88"
          x2="320"
          y2="652"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line
          x1="444"
          y1="88"
          x2="444"
          y2="652"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Stepped architectural planes */}
        <rect
          x="134"
          y="164"
          width="372"
          height="420"
          fill="var(--bg-subtle)"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        <rect
          x="196"
          y="228"
          width="248"
          height="292"
          fill="var(--bg-primary)"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1"
        />

        {/* Precision golden-ratio arcs & structural diagonals */}
        <circle
          cx="320"
          cy="374"
          r="124"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <circle
          cx="320"
          cy="374"
          r="186"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="4 6"
          strokeWidth="1"
        />

        {/* Architectural V axis */}
        <path
          d="M196 228L320 520L444 228"
          stroke="var(--accent-secondary)"
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />

        {/* Horizontal datum lines */}
        <line
          x1="40"
          y1="374"
          x2="600"
          y2="374"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <line
          x1="72"
          y1="520"
          x2="568"
          y2="520"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* Coordinate registration marks */}
        <g stroke="currentColor" strokeOpacity="0.5" strokeWidth="1">
          <path d="M64 88H80M72 80V96" />
          <path d="M560 88H576M568 80V96" />
          <path d="M64 652H80M72 644V660" />
          <path d="M560 652H576M568 644V660" />
        </g>

        {/* Minimal architectural spec caption inside frame */}
        <text
          x="92"
          y="628"
          fill="currentColor"
          fillOpacity="0.55"
          fontFamily="var(--font-mono), monospace"
          fontSize="10"
          letterSpacing="2.4"
        >
          FIG. 01 — STRUCTURAL ARCHITECTURE
        </text>
        <text
          x="548"
          y="628"
          textAnchor="end"
          fill="var(--accent-secondary)"
          fontFamily="var(--font-mono), monospace"
          fontSize="10"
          letterSpacing="2"
        >
          VEDYON // SYSTEMS
        </text>
      </svg>
    </div>
  );
}

export function SystemsBridgeVisual() {
  return (
    <div className="w-full border border-border bg-bg-elevated p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
        <span className="eyebrow-label">FIG. 02 — EVOLUTION ARCHITECTURE</span>
        <span className="font-mono text-xs text-text-secondary">
          STATE TRANSITION
        </span>
      </div>

      <svg
        viewBox="0 0 560 280"
        fill="none"
        role="img"
        aria-label="Diagram showing Vedyon as the structural bridge between current operations and future-ready technology infrastructure"
        className="w-full h-auto"
      >
        {/* Left column: Current State */}
        <rect
          x="16"
          y="36"
          width="156"
          height="208"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <text
          x="94"
          y="68"
          textAnchor="middle"
          fill="currentColor"
          fillOpacity="0.65"
          fontFamily="var(--font-mono), monospace"
          fontSize="10"
          letterSpacing="1.8"
        >
          CURRENT STATE
        </text>
        <line
          x1="40"
          y1="104"
          x2="148"
          y2="104"
          stroke="currentColor"
          strokeOpacity="0.22"
        />
        <line
          x1="40"
          y1="142"
          x2="124"
          y2="142"
          stroke="currentColor"
          strokeOpacity="0.22"
        />
        <line
          x1="40"
          y1="180"
          x2="140"
          y2="180"
          stroke="currentColor"
          strokeOpacity="0.22"
        />

        {/* Center Bridge: Vedyon */}
        <rect
          x="208"
          y="20"
          width="144"
          height="240"
          fill="var(--bg-primary)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.25"
        />
        <text
          x="280"
          y="58"
          textAnchor="middle"
          fill="var(--accent-secondary)"
          fontFamily="var(--font-mono), monospace"
          fontSize="10"
          letterSpacing="2"
        >
          VEDYON BRIDGE
        </text>
        <path
          d="M244 102L280 184L316 102"
          stroke="currentColor"
          strokeOpacity="0.8"
          strokeWidth="1.3"
        />
        <circle
          cx="280"
          cy="142"
          r="44"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.45"
          strokeDasharray="3 4"
        />
        <text
          x="280"
          y="236"
          textAnchor="middle"
          fill="currentColor"
          fillOpacity="0.65"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          letterSpacing="1.5"
        >
          STRATEGY + SYSTEMS
        </text>

        {/* Right column: Future Readiness */}
        <rect
          x="388"
          y="36"
          width="156"
          height="208"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text
          x="466"
          y="68"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--font-mono), monospace"
          fontSize="10"
          letterSpacing="1.8"
        >
          FUTURE READY
        </text>
        <rect
          x="412"
          y="92"
          width="108"
          height="32"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.65"
        />
        <rect
          x="412"
          y="136"
          width="108"
          height="32"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.65"
        />
        <rect
          x="412"
          y="180"
          width="108"
          height="32"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.65"
        />

        {/* Connecting vectors */}
        <line
          x1="172"
          y1="140"
          x2="208"
          y2="140"
          stroke="var(--accent-secondary)"
          strokeWidth="1.2"
        />
        <line
          x1="352"
          y1="140"
          x2="388"
          y2="140"
          stroke="var(--accent-secondary)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
