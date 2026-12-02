import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem", lg: "3rem" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        ivory: { DEFAULT: "#F5F0E8", deep: "#EFE7DB" },
        oat: { DEFAULT: "#E6D9C8", deep: "#D6C4AD" },
        espresso: { DEFAULT: "#4A332A", soft: "#6B5045" },
        // Sage is decorative on ivory; use sage.ink for any text (AA contrast).
        sage: { DEFAULT: "#A5A58D", ink: "#62624C" },
        charcoal: { DEFAULT: "#292622", soft: "#4D4842" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Noto Serif KR", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Noto Sans KR", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(4.5rem, 16vw, 15rem)", { lineHeight: "0.82", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.75rem, 7vw, 6.25rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(2rem, 4.4vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        eyebrow: ["0.72rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(41,38,34,0.04), 0 12px 32px -12px rgba(74,51,42,0.18)",
        lift: "0 2px 4px rgba(41,38,34,0.05), 0 30px 60px -24px rgba(74,51,42,0.32)",
      },
      borderRadius: {
        organic: "48% 52% 46% 54% / 55% 45% 55% 45%",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-3%, 2%)" },
          "40%": { transform: "translate(2%, -3%)" },
          "60%": { transform: "translate(-2%, -1%)" },
          "80%": { transform: "translate(3%, 3%)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        grain: "grain 8s steps(6) infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
