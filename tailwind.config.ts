import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0B0F",
        "ink-soft": "#111319",
        bone: "#F2F2F0",
        muted: "#8C8F98",
        line: "rgba(242, 242, 240, 0.12)",
        acid: "#B7FF5E",
        cyan: "#6EF3D6"
      },
      fontFamily: {
        sans: [
          "Inter Tight",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ],
        mono: [
          "Sohne Mono",
          "SFMono-Regular",
          "Consolas",
          "Liberation Mono",
          "monospace"
        ]
      },
      borderRadius: {
        soft: "8px"
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.19, 1, 0.22, 1)",
        kinetic: "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      boxShadow: {
        "frame": "0 24px 80px rgba(0, 0, 0, 0.35)",
        "accent": "0 0 38px rgba(183, 255, 94, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
