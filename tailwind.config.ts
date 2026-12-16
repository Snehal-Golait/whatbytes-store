import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0b5cb5", dark: "#094a94", soft: "#e8f1fc" },
        navy: { DEFAULT: "#06306b", deep: "#032a63" },
        ink: "#0a2a5e",
        canvas: "#f6f9fe",
      },
      fontFamily: { sans: ["\"Inter Variable\"", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 3px rgba(10,42,94,.06), 0 8px 24px rgba(10,42,94,.05)" },
    },
  },
  plugins: [],
};
export default config;
