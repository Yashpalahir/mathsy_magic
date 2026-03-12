import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#1E3A8A",
                    50: "#EFF4FF",
                    100: "#DBEAFE",
                    500: "#1E3A8A",
                    600: "#1e40af",
                    700: "#1d3a8a",
                    900: "#0f1f5c",
                },
                secondary: {
                    DEFAULT: "#F97316",
                    50: "#FFF7ED",
                    100: "#FFEDD5",
                    500: "#F97316",
                    600: "#EA6C0A",
                },
                accent: {
                    DEFAULT: "#FACC15",
                    50: "#FEFCE8",
                    100: "#FEF9C3",
                    500: "#FACC15",
                    600: "#EAB308",
                },
            },
            fontFamily: {
                sans: ["Inter", "Poppins", "system-ui", "sans-serif"],
            },
            boxShadow: {
                soft: "0 2px 15px -3px rgba(0,0,0,0.07), 0 10px 20px -2px rgba(0,0,0,0.04)",
                card: "0 1px 3px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.06)",
                hover: "0 4px 20px -2px rgba(30,58,138,0.15)",
            },
            borderRadius: {
                xl: "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
            },
            animation: {
                "fade-in": "fadeIn 0.3s ease-in-out",
                "slide-up": "slideUp 0.3s ease-out",
                "pulse-soft": "pulseSoft 2s ease-in-out infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(10px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulseSoft: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.7" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
