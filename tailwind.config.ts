import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        voltrex: {
          black: '#0A0A12',
          dark: '#0F0F1A',
          surface: '#141420',
          'surface-light': '#1A1A2A',
          gold: '#D4AF37',
          'gold-light': '#E8C84A',
          'gold-dark': '#B8941F',
          silver: '#C9CDD2',
          'silver-light': '#E0E3E8',
          white: '#F8F8F8',
          blue: '#1E90FF',
          'blue-dark': '#1570CC',
          charcoal: '#1A1A28',
          navy: '#0D1120',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
        accent: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        // Neomorphism
        'neo': '8px 8px 20px rgba(0,0,0,0.6), -8px -8px 20px rgba(255,255,255,0.03)',
        'neo-sm': '4px 4px 10px rgba(0,0,0,0.5), -4px -4px 10px rgba(255,255,255,0.025)',
        'neo-lg': '12px 12px 30px rgba(0,0,0,0.7), -12px -12px 30px rgba(255,255,255,0.04)',
        'neo-inset': 'inset 4px 4px 10px rgba(0,0,0,0.5), inset -4px -4px 10px rgba(255,255,255,0.025)',
        'neo-inset-lg': 'inset 6px 6px 16px rgba(0,0,0,0.6), inset -6px -6px 16px rgba(255,255,255,0.03)',
        'neo-gold': '8px 8px 20px rgba(0,0,0,0.6), -8px -8px 20px rgba(255,255,255,0.03), 0 0 30px rgba(212,175,55,0.12)',
        'neo-hover': '6px 6px 16px rgba(0,0,0,0.5), -6px -6px 16px rgba(255,255,255,0.035), 0 0 20px rgba(212,175,55,0.08)',
        // Spatial layers
        'spatial-1': '0 1px 2px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.2)',
        'spatial-2': '0 4px 16px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.2)',
        'spatial-3': '0 8px 32px rgba(0,0,0,0.5), 0 16px 64px rgba(0,0,0,0.25)',
        'spatial-float': '0 20px 60px rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.3)',
        // Gold accents
        'gold': '0 0 30px rgba(212, 175, 55, 0.3)',
        'gold-lg': '0 0 60px rgba(212, 175, 55, 0.4)',
        'gold-glow': '0 0 40px rgba(212,175,55,0.2), 0 0 80px rgba(212,175,55,0.1)',
        // Legacy
        'silver': '0 0 30px rgba(201, 205, 210, 0.2)',
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'breathe': 'breathe 4s ease-in-out infinite',
        'levitate': 'levitate 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        breathe: {
          '0%, 100%': { boxShadow: '8px 8px 20px rgba(0,0,0,0.6), -8px -8px 20px rgba(255,255,255,0.03)' },
          '50%': { boxShadow: '8px 8px 20px rgba(0,0,0,0.6), -8px -8px 20px rgba(255,255,255,0.03), 0 0 30px rgba(212,175,55,0.08)' },
        },
        levitate: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-8px) scale(1.005)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 50%, #D4AF37 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0A0A12 0%, #0F0F1A 100%)',
      },
    },
  },
  plugins: [],
}

export default config
