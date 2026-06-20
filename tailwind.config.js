/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#D32F2F', light: '#FFEBEE', dark: '#B71C1C' },
        ey: { yellow: '#FFE600', dark: '#1A1A1A' },
        success: { DEFAULT: '#2E7D32', light: '#E8F5E9' },
        warning: { DEFAULT: '#F57F17', light: '#FFF8E1' },
        danger: { DEFAULT: '#C62828', light: '#FFEBEE' },
        info: { DEFAULT: '#01579B', light: '#E1F5FE' },
        surface: '#FFFFFF',
        bg: '#F5F6FA',
        card: '#FFFFFF',
        border: '#E5E7EB',
        muted: '#6B7280',
        subtle: '#9CA3AF',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { '2xl': '16px', '3xl': '24px', '4xl': '32px' },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'card-md': '0 4px 12px rgba(0,0,0,0.08)',
        bottom: '0 -2px 12px rgba(0,0,0,0.06)',
      },
      minHeight: { touch: '48px' },
    },
  },
  plugins: [],
}
