import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { obsidian:"#111217", ice:"#DFE5EB", race:"#E10F1B", brightred:"#FF4D4F", darkred:"#B80F17", navy:"#1A1C23", panel:"#23262E", wa:"#25D366" },
    fontFamily: { display:["var(--font-display)","Impact","sans-serif"], sans:["var(--font-body)","system-ui","sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
