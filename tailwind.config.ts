import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper:  "#F5EFE4",
        ink:    "#111009",
        ember:  "#D94F0A",
        sand:   "#E8DFD0",
        ash:    "#7A736A",
        // dark mode surfaces
        dkbg:   "#0E0D0B",
        dkcard: "#1A1916",
        dkborder:"#2A2825",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body:    ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
