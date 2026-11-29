/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'class' mode: required for SSR hydration with NativeWind on web —
  // 'media' mode makes react-native-css-interop throw on manual color scheme changes.
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        stage: '#141413',
        'stage-hover': '#2A2A28',
        canvas: '#F4F3EF',
        surface: '#FFFFFF',
        'surface-muted': '#EAE8E1',
        hairline: '#DFDDD6',
        ink: '#141413',
        'ink-secondary': '#52514D',
        'ink-tertiary': '#6E6D68',
        accent: '#D4FF2A',
        'accent-hover': '#C2EE1A',
        success: '#156E3F',
        warning: '#8A5A00',
        danger: '#C81E1E',
      },
      borderRadius: {
        none: '0px',
        sm: '0px',
        DEFAULT: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '0px',
      },
      fontFamily: {
        display: ['Archivo_800ExtraBold'],
        'display-bold': ['Archivo_700Bold'],
        sans: ['PlusJakartaSans_400Regular'],
        'sans-medium': ['PlusJakartaSans_500Medium'],
        'sans-semibold': ['PlusJakartaSans_600SemiBold'],
        'sans-bold': ['PlusJakartaSans_700Bold'],
        mono: ['JetBrainsMono_400Regular'],
        'mono-medium': ['JetBrainsMono_500Medium'],
      },
    },
  },
  plugins: [],
};
