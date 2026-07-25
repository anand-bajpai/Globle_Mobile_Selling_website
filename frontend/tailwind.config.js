/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF7A1A",
          orangeDark: "#E8650A",
          orangeLight: "#FFF1E6",
          dark: "#0B1220",
          slate: "#151B2C",
        },
        ink: {
          DEFAULT: "#0B1220",
          soft: "#1E2740",
        },
        trust: {
          DEFAULT: "#0E9F6E",
          light: "#E4F8EF",
        },
        success: "#22C55E",
        surface: "#F6F7FB",
        line: "#E7E9F1",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["\"Plus Jakarta Sans\"", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.85rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 2px 20px -6px rgba(11, 18, 32, 0.08)",
        card: "0 8px 30px -8px rgba(11, 18, 32, 0.14)",
        lift: "0 20px 45px -15px rgba(11, 18, 32, 0.28)",
        glow: "0 0 0 1px rgba(255,122,26,0.15), 0 8px 24px -8px rgba(255,122,26,0.35)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(14,159,110,0.35)" },
          "100%": { boxShadow: "0 0 0 8px rgba(14,159,110,0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 2.2s linear infinite",
        "pulse-ring": "pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
