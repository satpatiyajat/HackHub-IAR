/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Cream Typography + Red Accent Theme
        brand: {
          bg: '#050505',
          surface: '#0D0D0D',
          border: '#292624',
          'border-hover': '#423E3A',
          cream: '#F5F5DC',
          beige: '#F5F5DC',
          'muted-cream': '#A9A49A',
          'subtle-cream': '#68635B',
          red: '#E0442E',
          'bright-red': '#FF5140',
          success: '#6FAF7B',
        },
        // Updated Design Tokens
        resend: {
          void: '#050505',
          hairline: '#292624',
          'hairline-hover': '#423E3A',
          'hairline-light': '#332F2C',
          white: '#F5F5DC',
          bone: '#F5F5DC',
          ash: '#A9A49A',
          smoke: '#A9A49A',
          iron: '#68635B',
          charcoal: '#423E3A',
          lift: '#0D0D0D',
          violet: '#E0442E',
          'violet-glow': '#FF5140',
          blue: '#E0442E',
          'sky-blue': '#FF5140',
          green: '#6FAF7B',
          red: '#E0442E',
          amber: '#E0442E',
        },
        bio: {
          lime: '#6FAF7B',
          ink: '#0D0D0D',
          graphite: '#292624',
          lichen: '#A9A49A',
          paper: '#F5F5DC',
        },
        neon: {
          cyan: '#E0442E',
          green: '#6FAF7B',
          purple: '#E0442E',
          amber: '#FF5140',
          rose: '#E0442E',
          blue: '#FF5140',
        },
        dark: {
          950: '#050505',
          900: '#050505',
          850: '#0D0D0D',
          800: '#0D0D0D',
          750: '#141414',
          700: '#292624',
          600: '#423E3A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Commit Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'display': '-0.05em',
        'hero': '-0.03em',
        'mono': '-0.02em',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'DEFAULT': '6px',
        'md': '6px',
        'lg': '6px',
        'xl': '16px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'subtle': 'rgba(176, 199, 217, 0.145) 0px 0px 0px 1px',
        'subtle-2': 'rgb(0, 0, 0) 0px 0px 0px 8px',
        'card-hairline': '0 0 0 1px #292d30',
      },
    },
  },
  plugins: [],
}
