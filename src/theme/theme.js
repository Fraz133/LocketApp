import { Platform } from 'react-native';

// ─── Font Family Constants ─────────────────────────────────────────────────
// Loaded via @expo-google-fonts in AppNavigator.
// Kept intentionally modern and friendly for the pet-first brand.
const fontDisplay = Platform.select({
  ios: 'PlayfairDisplay_700Bold',
  android: 'PlayfairDisplay_700Bold',
  default: 'PlayfairDisplay_700Bold',
});

const fontBody = Platform.select({
  ios: 'PlusJakartaSans_500Medium',
  android: 'PlusJakartaSans_500Medium',
  default: 'PlusJakartaSans_500Medium',
});

const fontBodyBold = Platform.select({
  ios: 'PlusJakartaSans_700Bold',
  android: 'PlusJakartaSans_700Bold',
  default: 'PlusJakartaSans_700Bold',
});

// ─── Typography Scale ──────────────────────────────────────────────────────
export const Typography = {
  // Display serif headers (hero, onboarding)
  displayBig: {
    fontFamily: fontBodyBold,
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 44,
    color: '#1B1A2E',
    letterSpacing: -0.8,
  },
  headerBig: {
    fontFamily: fontBodyBold,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    color: '#1B1A2E',
    letterSpacing: -0.5,
  },
  headerMedium: {
    fontFamily: fontBodyBold,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    color: '#1B1A2E',
    letterSpacing: -0.2,
  },
  headerSmall: {
    fontFamily: fontBodyBold,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
    color: '#1B1A2E',
    letterSpacing: 0,
  },

  // Body text
  bodyBold: {
    fontFamily: fontBodyBold,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
    color: '#1B1A2E',
  },
  body: {
    fontFamily: fontBody,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    color: '#7A6F77',
  },
  caption: {
    fontFamily: fontBody,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    color: '#7A6F77',
  },
  captionBold: {
    fontFamily: fontBodyBold,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
    color: '#1B1A2E',
    letterSpacing: 0.4,
  },
  label: {
    fontFamily: fontBodyBold,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
    color: '#7A6F77',
    letterSpacing: 1.0,
    textTransform: 'uppercase',
  },
};

// ─── Layout Tokens ─────────────────────────────────────────────────────────
export const Layout = {
  padding: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 36,
  },
  borderRadius: {
    xs: 8,
    sm: 12,
    md: 18,
    lg: 24,
    xl: 32,
    xxl: 40,
    full: 9999,
  },
};

// ─── Animation Presets ─────────────────────────────────────────────────────
export const AnimationPresets = {
  springBouncy: {
    tension: 120,
    friction: 6,
    useNativeDriver: true,
  },
  springSnappy: {
    tension: 200,
    friction: 10,
    useNativeDriver: true,
  },
};
