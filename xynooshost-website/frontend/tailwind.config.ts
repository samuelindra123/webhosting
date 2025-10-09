import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
        extend: {
                colors: {
                        // XynoosHost Custom Color Scheme
                        'xynoos-primary': '#5B21B6',
                        'xynoos-secondary': '#0EA5E9',
                        'xynoos-accent': '#F59E0B',
                        'xynoos-dark': '#0F172A',
                        'xynoos-glow': '#22D3EE',
                        
                        // Gradient definitions
                        'gradient-primary': 'linear-gradient(135deg, #5B21B6 0%, #0EA5E9 100%)',
                        'gradient-glow': 'linear-gradient(135deg, #22D3EE 0%, #5B21B6 100%)',
                        
                        // shadcn/ui default colors (keeping for compatibility)
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        }
                },
                fontFamily: {
                        'poppins': ['Poppins', 'sans-serif'],
                        'inter': ['Inter', 'sans-serif']
                },
                animation: {
                        'glow': 'glow 2s ease-in-out infinite alternate',
                        'float': 'float 3s ease-in-out infinite',
                        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
                        'grid-move': 'grid-move 20s linear infinite',
                        'aurora': 'aurora 15s ease-in-out infinite'
                },
                keyframes: {
                        glow: {
                                '0%': { boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)' },
                                '100%': { boxShadow: '0 0 30px rgba(34, 211, 238, 0.8)' }
                        },
                        float: {
                                '0%, 100%': { transform: 'translateY(0px)' },
                                '50%': { transform: 'translateY(-10px)' }
                        },
                        'pulse-glow': {
                                '0%, 100%': { opacity: '0.8' },
                                '50%': { opacity: '1' }
                        },
                        'grid-move': {
                                '0%': { transform: 'translate(0, 0)' },
                                '100%': { transform: 'translate(50px, 50px)' }
                        },
                        aurora: {
                                '0%, 100%': { 
                                        background: 'linear-gradient(135deg, #5B21B6 0%, #0EA5E9 50%, #22D3EE 100%)'
                                },
                                '50%': { 
                                        background: 'linear-gradient(135deg, #0EA5E9 0%, #22D3EE 50%, #5B21B6 100%)'
                                }
                        }
                },
                backdropBlur: {
                        xs: '2px',
                }
        }
  },
  plugins: [tailwindcssAnimate],
};
export default config;
