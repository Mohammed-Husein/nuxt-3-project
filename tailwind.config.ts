import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        primary: "#214192",
        secondary: "#F9DE24",
      },
    },
    screens: {
      "3xl": "2560px",
    },
  },
  plugins: [],
};

export default config;
