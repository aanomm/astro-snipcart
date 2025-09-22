const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./node_modules/@lloydjatkinson/astro-snipcart/**/*.{astro,html,js,jsx,svelte,ts,tsx,vue}",
    "./node_modules/@lloydjatkinson/astro-snipcart-design-system/**/*.{astro,html,js,jsx,svelte,ts,tsx,vue}",
    "./src/**/*.{astro,html,js,jsx,svelte,ts,tsx,vue}",
  ],
  theme: {
    fontFamily: {
      sans: ['"Nunito"', '"Inter"', ...defaultTheme.fontFamily.sans],
      display: ['"Fredoka One"', ...defaultTheme.fontFamily.sans], // For headings
      // CaveatBrush: ['"CaveatBrush"', ...defaultTheme.fontFamily.sans], // CaveatBrush font - TEMPORARILY DISABLED
      serif: [...defaultTheme.fontFamily.serif],
      mono: [...defaultTheme.fontFamily.mono],
    },
    extend: {
      colors: {
        // Spodooki brand colors
        spodooki: {
          green: "#649300",
          "green-dark": "#527a00",
          "green-light": "#7db300",
          pink: "#e298bb",
          "pink-dark": "#d182a8",
          "pink-light": "#eab3ce",
        },
        // Override default primary colors to use Spodooki green
        primary: {
          50: "#f4f8f0",
          100: "#e8f1e0",
          200: "#d1e3c1",
          300: "#bad5a2",
          400: "#a3c783",
          500: "#649300", // Main Spodooki green
          600: "#527a00",
          700: "#3f5c00",
          800: "#2c3e00",
          900: "#192000",
        },
      },
      spacing: {
        // Custom spacing for card layouts
        card: "2.5rem",
        album: "3rem",
      },
      borderRadius: {
        // Custom border radius for cards
        card: "12px",
      },
      fontSize: {
        // Override default font sizes to be even larger site-wide
        xs: ["1rem", { lineHeight: "1.5rem" }], // was 0.75rem, now 16px
        sm: ["1.125rem", { lineHeight: "1.75rem" }], // was 0.875rem, now 18px
        base: ["1.25rem", { lineHeight: "2rem" }], // was 1rem, now 20px
        lg: ["1.375rem", { lineHeight: "2.125rem" }], // was 1.125rem, now 22px
        xl: ["1.5rem", { lineHeight: "2.25rem" }], // was 1.25rem, now 24px
        "2xl": ["1.75rem", { lineHeight: "2.5rem" }], // was 1.5rem, now 28px
        "3xl": ["2.25rem", { lineHeight: "2.75rem" }], // was 1.875rem, now 36px
        "4xl": ["2.75rem", { lineHeight: "3.25rem" }], // was 2.25rem, now 44px
        "5xl": ["3.5rem", { lineHeight: "4rem" }], // was 3rem, now 56px
        "6xl": ["4.25rem", { lineHeight: "4.75rem" }], // was 3.75rem, now 68px
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
