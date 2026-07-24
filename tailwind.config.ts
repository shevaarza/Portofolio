import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          deep: "#0EA5E9",
          mid: "#7DD3FC",
          pale: "#E0F2FE",
        },
        cloud: {
          DEFAULT: "#F8FBFF",
          soft: "#EEF6FC",
        },
        ink: {
          DEFAULT: "#1E3A5F",
          soft: "#3B5978",
        },
        mist: "#64748B",
        dawn: "#FDBA74",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "sky-gradient": "linear-gradient(180deg, #E0F2FE 0%, #F8FBFF 55%, #FFFFFF 100%)",
        "sky-gradient-dark": "linear-gradient(180deg, #0B1B2E 0%, #12263F 55%, #0B1B2E 100%)",
        "horizon-glow": "radial-gradient(60% 60% at 50% 0%, rgba(14,165,233,0.15) 0%, rgba(14,165,233,0) 70%)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%": { transform: "translateX(0) translateY(0)" },
          "50%": { transform: "translateX(30px) translateY(-10px)" },
          "100%": { transform: "translateX(0) translateY(0)" },
        },
        "drift-slow": {
          "0%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-40px)" },
          "100%": { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.8s ease-out forwards",
        drift: "drift 14s ease-in-out infinite",
        "drift-slow": "drift-slow 22s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
