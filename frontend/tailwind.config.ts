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
        // タイ国旗カラー
        'thai-red': '#DA291C',      // タイ国旗の赤
        'thai-blue': '#2D2A4A',     // タイ国旗の青
        'thai-white': '#FFFFFF',    // タイ国旗の白
      },
    },
  },
  plugins: [],
};
export default config;
