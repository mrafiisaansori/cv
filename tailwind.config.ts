import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // One tinted neutral ramp (midnight navy) + one accent.
        bg: "#060f1e",
        surface: "#0a1829",
        raised: "#0e2038",
        line: "rgba(150,185,235,0.12)",
        ink: "#e9eff9",
        soft: "#a3b4cc",
        mute: "#7388a6",
        brand: "#1f6feb",
        brandHi: "#4d94ff"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
