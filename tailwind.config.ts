import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "neon-green": "#39ff14",
        "neon-cyan": "#00ffff",
        "neon-magenta": "#ff00ff",
        terminal: "#0a0a0a",
      },
      fontFamily: {
        mono: ["var(--font-terminal)", "monospace"],
      },
      boxShadow: {
        "glow-green": "0 0 5px #39ff14, 0 0 20px rgba(57, 255, 20, 0.4)",
        "glow-cyan": "0 0 5px #00ffff, 0 0 20px rgba(0, 255, 255, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
