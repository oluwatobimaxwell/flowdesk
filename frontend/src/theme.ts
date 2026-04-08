import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'system',
  useSystemColorMode: true,
}

/**
 * Warm gray palette — hue 336° at low saturation (5–15%).
 * Replaces Chakra's cool blue-gray so dark mode feels cohesive
 * with the pink brand instead of cold and sterile.
 */
const gray = {
  50: '#faf8f9',
  100: '#f4f1f2',
  200: '#eae6e8',
  300: '#d6d1d3',
  400: '#a09b9d',
  500: '#726d70',
  600: '#555053',
  700: '#332e30',
  800: '#231e20',
  900: '#181315',
  950: '#110c0e',
}

const theme = extendTheme({
  config,

  fonts: {
    heading: `'Playfair Display', Georgia, 'Times New Roman', serif`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    mono: `'JetBrains Mono', 'Fira Code', 'Courier New', monospace`,
  },

  colors: {
    gray,
    brand: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
    },
  },

  components: {
    Button: {
      defaultProps: { colorScheme: 'pink' },
    },
    Checkbox: {
      defaultProps: { colorScheme: 'pink' },
    },
    Radio: {
      defaultProps: { colorScheme: 'pink' },
    },
    Switch: {
      defaultProps: { colorScheme: 'pink' },
    },
    Badge: {
      defaultProps: { colorScheme: 'pink' },
    },
    Heading: {
      baseStyle: {
        fontWeight: '700',
        letterSpacing: '-0.02em',
      },
    },
  },

  styles: {
    global: {
      'html, body': {
        fontFeatureSettings: '"cv02", "cv03", "cv04", "cv11"',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
    },
  },
})

export default theme
