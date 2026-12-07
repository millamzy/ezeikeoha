import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand: Deep Mahogany Espresso & Warm Earth (dominant palette from pattern)
        forest: {
          DEFAULT: "#23120A", // Rich Dark Mahogany Earth
          dark: "#160B06",    // Deep Espresso Charcoal
          deep: "#0E0603",    // Midnight African Earth
          medium: "#381C10",  // Warm Roasted Mahogany
          light: "#502817",   // Warm Russet Wood
          subtle: "#F7EFE6",  // Subtle Warm Cream Tint
        },
        // Secondary brand: Warm Radiant Amber, Burnt Ochre & Sun Gold from pattern
        gold: {
          DEFAULT: "#D86E26", // Radiant Warm Amber Ochre
          soft: "#E88C35",    // Sunlit Amber Gold
          light: "#FAF0E3",   // Warm Cream Glow
          amber: "#F29D38",   // Golden Amber
          dark: "#9E3E12",    // Deep Burnt Sienna Terracotta
        },
        // Terracotta & Ochre direct accents
        terracotta: {
          DEFAULT: "#9E3E12",
          dark: "#7A280B",
          light: "#BF4E1B",
          amber: "#D86E26",
        },
        sand: {
          DEFAULT: "#FAF5EE",
          light: "#FCFAF6",
          dark: "#F2E7D7",
          border: "#E5D5C0",
        },
        charcoal: {
          DEFAULT: "#1E110A",
          soft: "#352118",
          muted: "#735A4D",
          light: "#9C8476",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        heading: ["var(--font-playfair)", "serif"],
      },
      boxShadow: {
        heritage: "0 10px 30px -10px rgba(35, 18, 10, 0.16)",
        "heritage-lg": "0 20px 40px -15px rgba(35, 18, 10, 0.28)",
        "gold-glow": "0 0 25px -5px rgba(216, 110, 38, 0.45)",
        "amber-glow": "0 0 35px -5px rgba(232, 140, 53, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
