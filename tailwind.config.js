import { createRequire } from "module";
import { fileURLToPath } from "url";

const require = createRequire(fileURLToPath(import.meta.url));
const wexPreset = require("@wex/design-tokens/tailwind-preset");

/** @type {import('tailwindcss').Config} */
export default {
  presets: [wexPreset],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@wex/components-react/**/*.{ts,tsx}",
    "./node_modules/@wex/components-react/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Custom extensions can go here if needed
    },
  },
  plugins: [require("tailwindcss-animate")],
}