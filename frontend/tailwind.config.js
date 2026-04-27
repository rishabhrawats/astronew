/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Outfit"', "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#1A1A1A",
          soft: "#5A5A5A",
        },
        cream: {
          DEFAULT: "#FBF9F6",
          warm: "#F2EBE1",
        },
        maroon: {
          DEFAULT: "#4A1525",
          deep: "#3A101C",
          light: "#6B1F35",
        },
        gold: {
          DEFAULT: "#C6A87C",
          deep: "#A88A5C",
          light: "#E0CBA8",
        },
        line: "#E5DACE",
        background: "#FBF9F6",
        foreground: "#1A1A1A",
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
        primary: {
          DEFAULT: "#4A1525",
          foreground: "#FBF9F6",
        },
        secondary: {
          DEFAULT: "#F2EBE1",
          foreground: "#1A1A1A",
        },
        muted: {
          DEFAULT: "#F2EBE1",
          foreground: "#5A5A5A",
        },
        accent: {
          DEFAULT: "#C6A87C",
          foreground: "#1A1A1A",
        },
        destructive: {
          DEFAULT: "#a33",
          foreground: "#fff",
        },
        border: "#E5DACE",
        input: "#E5DACE",
        ring: "#4A1525",
      },
      borderRadius: {
        lg: "4px",
        md: "2px",
        sm: "1px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float-slow": "float-slow 7s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
        marquee: "marquee 40s linear infinite",
        "fade-in-up": "fade-in-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
