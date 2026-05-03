/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
        sans: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
      },
      colors: {
        eion: {
          bg: '#0a0a0a',
          surface: '#111111',
          border: '#1e1e1e',
          line: '#2a2a2a',
          ink: '#f5f5f5',
          muted: '#6b6b6b',
          dim: '#3a3a3a',
          accent: '#00ff88',
          'accent-dim': '#00cc6a',
          error: '#ff4444',
          warn: '#ffb347',
          info: '#4af0ff',
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
