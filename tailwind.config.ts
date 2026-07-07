import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16201f",
        mist: "#eef5f1",
        pine: "#1f6f5b",
        coral: "#e86f51",
        gold: "#f2b84b"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(22, 32, 31, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
