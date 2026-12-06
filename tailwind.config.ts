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
        brand: {
          red: "#C8102E",
          "red-hover": "#A50E25",
          navy: "#252525",
          "navy-light": "#3B2529",
          "light-red": "#FFF0F2",
          "light-red-hover": "#FFE0E5",
          bg: "#F7F9FC",
          text: "#263445",
          "text-muted": "#627D98",
        },
      },
      boxShadow: {
        card: "0 2px 8px -2px rgba(37, 37, 37, 0.08), 0 4px 16px -4px rgba(37, 37, 37, 0.04)",
        "card-hover": "0 8px 24px -4px rgba(200, 16, 46, 0.12), 0 4px 12px -2px rgba(37, 37, 37, 0.06)",
        search: "0 10px 30px -5px rgba(200, 16, 46, 0.15), 0 4px 10px -2px rgba(37, 37, 37, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
