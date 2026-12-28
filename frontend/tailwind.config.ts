import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#080b12",
        surface: "#0e121c",
        elevated: "#141a27",
        line: "#202737",
        muted: "#8c96aa",
        accent: "#8b9cff",
        "accent-strong": "#7388ff",
      },
      boxShadow: {
        panel: "0 18px 50px rgba(0, 0, 0, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
