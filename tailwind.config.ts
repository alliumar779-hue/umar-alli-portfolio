import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#101827", navy: "#101C35", electric: "#426BFF", paper: "#F5F5F2" }, fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"], serif: ["Georgia", "serif"] } } },
  plugins: [],
};
export default config;
