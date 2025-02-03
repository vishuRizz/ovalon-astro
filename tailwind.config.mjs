/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: "hsl(var(--brand))",
        "brand-foreground": "hsl(var(--brand-foreground))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",

        primary: "hsl(var(--brand))",
        "primary-foreground": "hsl(var(--background))",

        secondary: "hsl(var(--muted))",
        "secondary-foreground": "hsl(var(--foreground))",

        accent: "hsl(var(--brand))",
        "accent-foreground": "hsl(var(--background))",

        destructive: "hsl(0 100% 50%)",
        "destructive-foreground": "hsl(var(--background))",

        input: "hsl(var(--muted))",
        ring: "hsl(var(--brand))",
      },
      animation: {
        appear: "appear 0.5s ease-out forwards",
        "appear-zoom": "appear-zoom 0.8s ease-out forwards",
        marquee: "marquee var(--duration, 30s) linear infinite",
      },
      keyframes: {
        appear: {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "appear-zoom": {
          "0%": {
            opacity: "0",
            transform: "scale(0.98)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)",
          },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
