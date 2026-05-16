/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FF6A00",
        secondary: "#1F7A3D",
        accent: "#FFC107",
        dark: "#111827",
        surface: "#1A1A1A",
        background: "#0F1115",
        muted: "#6B7280",
        light: "#F5F5F5",
      },
      fontFamily: {
        heading: ["PlayfairDisplay-Bold"],
        "heading-regular": ["PlayfairDisplay-Regular"],
        body: ["Inter-Regular"],
        "body-medium": ["Inter-Medium"],
        "body-bold": ["Inter-Bold"],
      },
    },
  },
  plugins: [],
};
