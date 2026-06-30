// ─── Bright Pet-First GenZ Color Palette ─────────────────────────────────────
export const Colors = {
  // Core backgrounds
  background: '#FFF9F1',       // Warm cream
  cardBg: '#FFFFFF',
  darkSurface: '#231F20',      // Used sparingly for device frames and contrast

  // Primary brand
  royalBlue: '#FF7B66',        // Coral brand accent
  royalBlueMuted: '#FFA58C',    // Softer coral tint
  lightBlue: '#D7F2FF',        // Sky tint

  // Text
  black: '#211F24',
  white: '#FFFFFF',
  grayText: '#7A6F77',
  grayLight: '#B7AEB3',

  // GenZ Pastels (soft, curated)
  pastelYellow: '#FFF0B8',     // Butter yellow
  pastelPink: '#FFE2E8',       // Petal pink
  pastelBlue: '#E6F6FF',       // Soft sky blue
  pastelMint: '#DFF8EA',       // Fresh mint
  pastelLavender: '#EEE6FF',   // Lilac tint

  // Pastel category accent fills
  catYellow: '#FFE58E',
  catPink: '#FFC0D1',
  catBrown: '#F4E2D7',

  // Borders and dividers
  border: '#F1E5DA',
  borderDark: '#DBCBB9',

  // Status / feedback
  success: '#27C08A',          // Mint green
  error: '#FF6F7D',            // Coral red
  warning: '#FFB85C',          // Amber

  // Gradient stops (for LinearGradient use)
  gradientStart: '#FFF0B8',    // Butter
  gradientEnd: '#FFB39A',      // Peach

  // Glassmorphism
  glassBg: 'rgba(255, 255, 255, 0.72)',
  glassBorder: 'rgba(255, 255, 255, 0.45)',
};

export const Shadows = {
  soft: {
    shadowColor: '#B88A73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
  },
  card: {
    shadowColor: '#A97D66',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 5,
  },
  button: {
    shadowColor: '#D86B54',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 6,
  },
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
};
