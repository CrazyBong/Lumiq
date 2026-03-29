import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rosewater: "#FCECDF",
        crimson: "#9E122C",
        tangerine: "#EE6A43",
        coral: "#F99D90",
        golden: "#FBCB77",
        nearblack: "#1a1a1a",

        // Map them back to the semantic names for components
        bg: "#FCECDF",
        surface: "#F99D90",
        "surface-2": "#FBCB77",
        "surface-3": "#FFFDF9",
        border: "#1a1a1a",
        "text-primary": "#1a1a1a",
        "text-secondary": "#5a2d2d",
        "text-muted": "#9a6a5a",
        accent: "#9E122C",
        "accent-2": "#EE6A43",
        "accent-3": "#FBCB77",
      },
      boxShadow: {
        neo: "4px 4px 0px 0px #1a1a1a",
        "neo-sm": "2px 2px 0px 0px #1a1a1a",
        "neo-lg": "6px 6px 0px 0px #1a1a1a",
        "neo-press": "1px 1px 0px 0px #1a1a1a",
        "neo-none": "0px 0px 0px 0px #1a1a1a",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
