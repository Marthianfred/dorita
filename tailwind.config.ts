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
        primary: "#840517",
        "primary-container": "#a6242b",
        secondary: "#436182",
        background: "#fdf9ef",
        surface: "#f7f3e9",
        "surface-low": "#f0ebe0",
        "surface-high": "#faf8f3",
        tertiary: "#5b3814",
        "on-surface": "#1c1c16",
        "on-surface-variant": "#4a4a44",
        "on-primary": "#ffffff",
        outline: "#e1bfbc",
      },
      borderRadius: {
        md: "0.75rem",
        xl: "1.5rem",
      },
      fontFamily: {
        newsreader: ["Newsreader", "Georgia", "serif"],
        jakarta: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;