const { nextui } = require("@nextui-org/react");

/** @type {import('tailwindcss').Config} */
const nextConfig = {
  content: [
    "./src/**/*.{html,js}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**.{js,ts,jsx,tsx,mdx}",
    "./app/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/tw-elements/dist/js/**/*.js",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    screens: {
      xxs: "300px",
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },

    extend: {
      backgroundImage: {
        "gradient-45deg": "linear-gradient(45deg, #081b29, #0ef)",
        "gradient-mirror-45deg": "linear-gradient(-45deg, #0ef,#081b29)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        // Leaf falling animation remains unchanged
        leaf: {
          "0%": {
            opacity: 0,
            top: "-10%",
            transform: "translateX(20px) rotate(0deg)",
          },
          "10%": { opacity: 1 },
          "20%": { transform: "translateX(-20px) rotate(45deg)" },
          "40%": { transform: "translateX(-20px) rotate(90deg)" },
          "60%": { transform: "translateX(20px) rotate(180deg)" },
          "80%": { transform: "translateX(-20px) rotate(45deg)" },
          "100%": { top: "110%", transform: "translateX(20px) rotate(225deg)" },
        },
        // Modify the girl animation to reduce off-screen time
        girl: {
          "0%": { transform: "translateX(60vw)" },
          "45%": { transform: "translateX(-60vw)" }, // Girl exits screen at 45%
          "46%": { transform: "translateX(-60vw) rotateY(180deg)" }, // Immediately rotate
          "100%": { transform: "translateX(60vw) rotateY(180deg)" }, // Reappear without long delay
        },
      },
      animation: {
        // Leaf animations for variation
        leaf1: "leaf 20s linear infinite",
        leaf2: "leaf 14s linear infinite",
        leaf3: "leaf 12s linear infinite",
        leaf4: "leaf 15s linear infinite",
        // Girl animation with reduced off-screen time
        girl: "girl 20s linear infinite",
      },
      height: {
        inherit: "inherit",
      },
      skew: {
        180: "-45deg",
      },
    },
  },
  darkMode: "class",
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".scrollbar-hidden": {
          scrollbarWidth: "0",
          "-msOverflowStyle": "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },
      };
      addUtilities(newUtilities, ["responsive", "hover"]);
    },
    nextui({
      prefix: "nextui", // prefix for themes variables
      addCommonColors: false, // override common colors (e.g. "blue", "green", "pink").
      defaultTheme: "light", // default theme from the themes object
      defaultExtendTheme: "light", // default theme to extend on custom themes
      layout: {}, // common layout tokens (applied to all themes)
      themes: {
        light: {
          layout: {
            hoverOpacity: 0.8, //  this value is applied as opacity-[value] when the component is hovered
            boxShadow: {
              // shadow-small
              small:
                "0px 0px 5px 0px rgb(0 0 0 / 0.02), 0px 2px 10px 0px rgb(0 0 0 / 0.06), 0px 0px 1px 0px rgb(0 0 0 / 0.3)",
              // shadow-medium
              medium:
                "0px 0px 15px 0px rgb(0 0 0 / 0.03), 0px 2px 30px 0px rgb(0 0 0 / 0.08), 0px 0px 1px 0px rgb(0 0 0 / 0.3)",
              // shadow-large
              large:
                "0px 0px 30px 0px rgb(0 0 0 / 0.04), 0px 30px 60px 0px rgb(0 0 0 / 0.12), 0px 0px 1px 0px rgb(0 0 0 / 0.3)",
            },
          }, // light theme layout tokens
          colors: {}, // light theme colors
        },
        dark: {
          layout: {
            hoverOpacity: 0.9, //  this value is applied as opacity-[value] when the component is hovered
            boxShadow: {
              // shadow-small
              small:
                "0px 0px 5px 0px rgb(0 0 0 / 0.05), 0px 2px 10px 0px rgb(0 0 0 / 0.2), inset 0px 0px 1px 0px rgb(255 255 255 / 0.15)",
              // shadow-medium
              medium:
                "0px 0px 15px 0px rgb(0 0 0 / 0.06), 0px 2px 30px 0px rgb(0 0 0 / 0.22), inset 0px 0px 1px 0px rgb(255 255 255 / 0.15)",
              // shadow-large
              large:
                "0px 0px 30px 0px rgb(0 0 0 / 0.07), 0px 30px 60px 0px rgb(0 0 0 / 0.26), inset 0px 0px 1px 0px rgb(255 255 255 / 0.15)",
            },
          }, // dark theme layout tokens
          colors: {}, // dark theme colors
        },
      },
    }),
  ],
};

export default nextConfig;
