module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './layouts/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        navy: {
          DEFAULT: '#0F172A', // Deep Navy Blue
          light: '#1e293b', // Slightly lighter navy
        },
        clinical: {
          DEFAULT: '#2563EB', // Clinical Blue
        },
        background: {
          DEFAULT: '#F8FAFC', // Very Light Gray/Blue
        },
        surface: {
          DEFAULT: '#FFFFFF', // Pure White
        },
        // Semantic Colors
        success: {
          DEFAULT: '#10B981', // Emerald Green
        },
        warning: {
          DEFAULT: '#F59E0B', // Amber
        },
        critical: {
          DEFAULT: '#E11D48', // Rose Red
        },
        neutral: {
          DEFAULT: '#64748B', // Slate Gray
        },
        // Text Colors
        slate: {
          900: '#334155', // Primary text
          500: '#64748B', // Secondary text
        },
        border: {
          DEFAULT: '#E2E8F0', // Card border
        },
      },
      borderRadius: {
        card: '12px',
        pill: '9999px',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'SF Pro Display', 'sans-serif'],
        mono: ['Fira Code', 'Roboto Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 2px 8px 0 rgba(16, 30, 54, 0.06)',
      },
    },
  },
  plugins: []
};
