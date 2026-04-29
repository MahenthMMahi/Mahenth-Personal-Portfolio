import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
      },
      boxShadow: {
        premium: "0 0 0 1px rgba(255,255,255,0.08) inset, 0 20px 60px rgba(109,40,217,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;

