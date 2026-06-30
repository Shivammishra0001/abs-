import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ABS brand palette — derived from the logo.
        navy: {
          DEFAULT: "#081B2F",
          900: "#081B2F",
          800: "#0E2840",
          700: "#15395A",
          600: "#1E4A73",
          500: "#2C5C8A",
        },
        orange: {
          DEFAULT: "#FF6A00",
          light: "#FF8534",
          dark: "#E25D00",
          50: "#FFF3EB",
        },
        steel: {
          DEFAULT: "#6B7280",
          light: "#94A3B8",
        },
        // Neutral system
        surface: "#F8FAFC",
        line: "#E5E7EB",
        ink: "#111827",
        muted: "#64748B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
      },
      maxWidth: {
        container: "1320px",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(8, 27, 47, 0.08), 0 4px 16px -4px rgba(8, 27, 47, 0.06)",
        card: "0 4px 24px -6px rgba(8, 27, 47, 0.10), 0 2px 8px -4px rgba(8, 27, 47, 0.06)",
        lift: "0 24px 48px -12px rgba(8, 27, 47, 0.18), 0 8px 24px -8px rgba(8, 27, 47, 0.10)",
        glow: "0 8px 24px -6px rgba(255, 106, 0, 0.45)",
        "glow-lg": "0 16px 40px -8px rgba(255, 106, 0, 0.5)",
        navbar: "0 1px 0 0 rgba(229, 231, 235, 1), 0 8px 24px -12px rgba(8, 27, 47, 0.12)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backgroundImage: {
        "hero-fade":
          "linear-gradient(180deg, rgba(8,27,47,0) 0%, rgba(8,27,47,0.55) 100%)",
        "soft-gradient":
          "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
        "orange-gradient":
          "linear-gradient(135deg, #FF8534 0%, #FF6A00 100%)",
        "navy-gradient":
          "linear-gradient(135deg, #0E2840 0%, #081B2F 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
