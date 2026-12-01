import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--bg-primary)",
          elevated: "var(--bg-elevated)",
          subtle: "var(--bg-subtle)",
        },
        nav: {
          bg: "var(--nav-bg)",
          text: "var(--nav-text)",
          muted: "var(--nav-muted)",
          border: "var(--nav-border)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
        },
        border: {
          DEFAULT: "var(--border-color)",
          strong: "var(--border-strong)",
        },
        btn: {
          bg: "var(--btn-bg)",
          text: "var(--btn-text)",
          hover: "var(--btn-hover)",
        },
        accent: {
          DEFAULT: "var(--accent-secondary)",
        },
        brand: {
          olive: "#574A24",
          cream: "#F3EEDF",
          navy: "#101B30",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        wordmark: ["var(--font-wordmark)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        editorial: "84rem",
      },
      letterSpacing: {
        editorial: "0.14em",
        wordmark: "0.08em",
      },
    },
  },
  plugins: [],
};

export default config;
