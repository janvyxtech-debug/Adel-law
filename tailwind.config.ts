import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#0a0a0a",
          soft: "#131311",
          card: "#1b1a17",
        },
        gold: {
          DEFAULT: "#c9a961",
          light: "#e8d9ae",
          dim: "#8a7440",
        },
        cream: "#f4f2ec",
        muted: "#93938c",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
        plex: ["var(--font-plex)", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          "0%": { opacity: "0", transform: "translateY(-18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s cubic-bezier(.16,.8,.24,1) both",
        fadeDown: "fadeDown 0.9s cubic-bezier(.16,.8,.24,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
