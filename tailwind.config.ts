import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // 👇 Common device-based breakpoints
        xs: { max: "480px" }, // Small phones (iPhone SE, Galaxy Mini)
        sm: "640px", // Phones (portrait)
        md: "768px", // Tablets (portrait)
        lg: "1024px", // Laptops
        xl: "1280px", // Desktops
        "2xl": "1536px", // Large desktops / 2K screens
        "3xl": "1920px", // Full HD screens
        "4xl": "2560px", // 4K screens
      },
    },
  },
  plugins: [],
};
export default config;
