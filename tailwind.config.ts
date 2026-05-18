import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Stark Industries palette
        navy: {
          DEFAULT: '#0A1628',
          deep: '#050B14',
          light: '#152238',
        },
        arc: {
          DEFAULT: '#378ADD',
          bright: '#5BB0FF',
          dim: '#1F5C9C',
        },
        gold: {
          DEFAULT: '#C9A96E',
          bright: '#E8C887',
          dim: '#8B7548',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        display: ['Orbitron', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'arc-glow': '0 0 20px rgba(55, 138, 221, 0.45), 0 0 40px rgba(55, 138, 221, 0.15)',
        'gold-glow': '0 0 12px rgba(201, 169, 110, 0.6)',
      },
      keyframes: {
        'arc-pulse': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.85', filter: 'brightness(1.35)' },
        },
        'flash-gold': {
          '0%, 100%': { color: '#C9A96E' },
          '50%': { color: '#E8C887', textShadow: '0 0 10px rgba(232,200,135,0.8)' },
        },
      },
      animation: {
        'arc-pulse': 'arc-pulse 2s ease-in-out infinite',
        'flash-gold': 'flash-gold 0.8s ease-in-out',
      },
    },
  },
  plugins: [],
}

export default config
