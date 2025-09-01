module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./*.html"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep teal for CTA dominance and trust
        primary: {
          50: "#F0F9F8", // teal-50
          100: "#CCE7E5", // teal-100
          200: "#99CFCB", // teal-200
          300: "#66B7B1", // teal-300
          400: "#339F97", // teal-400
          500: "#2C5F5D", // teal-500 - Main primary
          600: "#234C4A", // teal-600
          700: "#1A3937", // teal-700
          800: "#112624", // teal-800
          900: "#081311", // teal-900
          DEFAULT: "#2C5F5D", // teal-500
        },
        
        // Secondary Colors - Warm cream for section backgrounds
        secondary: {
          50: "#FEFDFB", // stone-50
          100: "#F5F2E8", // stone-100 - Main secondary
          200: "#EBE5D1", // stone-200
          300: "#E1D8BA", // stone-300
          400: "#D7CBA3", // stone-400
          500: "#CDBE8C", // stone-500
          600: "#A49870", // stone-600
          700: "#7B7254", // stone-700
          800: "#524C38", // stone-800
          900: "#29261C", // stone-900
          DEFAULT: "#F5F2E8", // stone-100
        },

        // Accent Colors - Gold for transformation highlights
        accent: {
          50: "#FDF9E7", // yellow-50
          100: "#F9EFBC", // yellow-100
          200: "#F3DF79", // yellow-200
          300: "#EDCF36", // yellow-300
          400: "#D4AF37", // yellow-400 - Main accent
          500: "#AA8C2C", // yellow-500
          600: "#806921", // yellow-600
          700: "#554616", // yellow-700
          800: "#2B230B", // yellow-800
          900: "#151105", // yellow-900
          DEFAULT: "#D4AF37", // yellow-400
        },

        // Background Colors
        background: "#FFFFFF", // white
        surface: "#FAF8F3", // stone-50

        // Text Colors
        "text-primary": "#2D2D2D", // gray-800
        "text-secondary": "#6B6B6B", // gray-500

        // Status Colors
        success: {
          50: "#E8F5E8", // green-50
          100: "#C8E6C9", // green-100
          200: "#A5D6A7", // green-200
          300: "#81C784", // green-300
          400: "#66BB6A", // green-400
          500: "#4CAF50", // green-500 - Main success
          600: "#43A047", // green-600
          700: "#388E3C", // green-700
          800: "#2E7D32", // green-800
          900: "#1B5E20", // green-900
          DEFAULT: "#4CAF50", // green-500
        },

        warning: {
          50: "#FFF3F0", // orange-50
          100: "#FFE0D6", // orange-100
          200: "#FFC1AD", // orange-200
          300: "#FFA284", // orange-300
          400: "#FF835B", // orange-400
          500: "#FF6B35", // orange-500 - Main warning
          600: "#E55A2B", // orange-600
          700: "#CC4921", // orange-700
          800: "#B23817", // orange-800
          900: "#99270D", // orange-900
          DEFAULT: "#FF6B35", // orange-500
        },

        error: {
          50: "#FEF2F2", // red-50
          100: "#FED7D7", // red-100
          200: "#FEB2B2", // red-200
          300: "#FC8181", // red-300
          400: "#F56565", // red-400
          500: "#E53E3E", // red-500 - Main error
          600: "#C53030", // red-600
          700: "#9B2C2C", // red-700
          800: "#742A2A", // red-800
          900: "#4A1717", // red-900
          DEFAULT: "#E53E3E", // red-500
        },

        // Border Colors
        border: {
          DEFAULT: "#E5E5E5", // gray-200
          light: "#F3F4F6", // gray-100
          dark: "#D1D5DB", // gray-300
        },
      },

      fontFamily: {
        'playfair': ['Playfair Display', 'serif'], // Headlines
        'inter': ['Inter', 'sans-serif'], // Body and CTAs
        'crimson': ['Crimson Text', 'serif'], // Accents and testimonials
        'sans': ['Inter', 'sans-serif'], // Default sans
        'serif': ['Playfair Display', 'serif'], // Default serif
      },

      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }], // 56px
        'h1': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }], // 48px
        'h2': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }], // 36px
        'h3': ['1.875rem', { lineHeight: '1.3' }], // 30px
        'h4': ['1.5rem', { lineHeight: '1.4' }], // 24px
        'h5': ['1.25rem', { lineHeight: '1.4' }], // 20px
        'h6': ['1.125rem', { lineHeight: '1.4' }], // 18px
        'body': ['1rem', { lineHeight: '1.6' }], // 16px
        'body-sm': ['0.875rem', { lineHeight: '1.6' }], // 14px
        'caption': ['0.75rem', { lineHeight: '1.5' }], // 12px
      },

      boxShadow: {
        'primary': '0 4px 12px rgba(44, 95, 93, 0.15)', // CTA buttons
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)', // Testimonial cards
        'soft': '0 1px 3px rgba(0, 0, 0, 0.05)', // Subtle elevation
      },

      borderRadius: {
        'xl': '1rem', // 16px
        '2xl': '1.5rem', // 24px
      },

      transitionDuration: {
        '250': '250ms', // Smooth transitions
        '300': '300ms', // Reveal animations
      },

      transitionTimingFunction: {
        'out': 'cubic-bezier(0, 0, 0.2, 1)', // ease-out
      },

      spacing: {
        '18': '4.5rem', // 72px
        '88': '22rem', // 352px
        '128': '32rem', // 512px
      },

      maxWidth: {
        '8xl': '88rem', // 1408px
        '9xl': '96rem', // 1536px
      },
    },
  },
  plugins: [],
}