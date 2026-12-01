import type { Config } from "tailwindcss"
import plugin from "tailwindcss/plugin"

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: ["class"],
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(2.625rem, min(1.35rem + 4.4vw, 11.5vh), 5.5rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "display-2": ["clamp(2.125rem, min(1.4rem + 2.8vw, 7.6vh), 4rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "display-3": ["clamp(1.625rem, 1.25rem + 1.5vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.022em" }],
        lead: ["clamp(1.0625rem, 1rem + 0.35vw, 1.3125rem)", { lineHeight: "1.55" }],
      },
      colors: {
        /* ACBYTES brand */
        navy: {
          DEFAULT: token("brand-navy"),
          deep: token("navy-deep"),
          raised: token("navy-raised"),
          line: token("navy-line"),
        },
        cyan: {
          DEFAULT: token("brand-cyan"),
          bright: token("cyan-bright"),
          ink: token("cyan-ink"),
          tint: token("cyan-tint"),
        },
        mist: token("mist"),
        haze: token("haze"),
        slate: token("slate"),
        rule: token("rule"),

        /* shadcn/ui semantic tokens, mapped to the brand in app/global.css */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: token("brand-cyan"),
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        panel: "clamp(1.5rem, 1rem + 2vw, 2.75rem)",
      },
      boxShadow: {
        card: "0 1px 2px rgb(var(--brand-navy) / 0.06), 0 12px 32px -12px rgb(var(--brand-navy) / 0.18)",
        float: "0 24px 60px -20px rgb(var(--navy-deep) / 0.55)",
      },
      transitionTimingFunction: {
        brand: "var(--ease-brand)",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    plugin(({ addVariant }) => {
      // Motion is allowed (JS present, no reduced-motion preference).
      addVariant("mo", 'html[data-motion="on"] &')
      // Pinned, scroll-scrubbed compositions: motion allowed AND a viewport large enough.
      // Keep the media query in sync with PIN_QUERY (lib/scroll-progress.ts) and app/global.css.
      addVariant("pin", '@media (min-width: 1024px) and (min-height: 600px) { html[data-motion="on"] & }')
    }),
  ],
}

export default config
