import React, { useRef } from 'react';
import {
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { Colors, Shadows } from '../theme/colors';
import { Typography } from '../theme/theme';

/**
 * PremiumButton - A polished, animated pill-shaped button for the PawLoop GenZ aesthetic.
 *
 * Props:
 *   title        (string)  - Button label text
 *   onPress      (func)    - Press handler
 *   variant      (string)  - 'primary' | 'secondary' | 'ghost' | 'danger'
 *   size         (string)  - 'sm' | 'md' | 'lg'
 *   loading      (bool)    - Show a spinner
 *   disabled     (bool)    - Disable interaction
 *   style        (object)  - Additional container styles
 *   textStyle    (object)  - Additional text styles
 */
export default function PremiumButton({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  children,
}) {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const opacityValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: 0.95,
        tension: 120,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacityValue, {
        toValue: 0.9,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: 1,
        tension: 120,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacityValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const getContainerStyle = () => {
    const base = [styles.button, styles[`size_${size}`]];
    switch (variant) {
      case 'primary':   return [...base, styles.primary];
      case 'secondary': return [...base, styles.secondary];
      case 'ghost':     return [...base, styles.ghost];
      case 'danger':    return [...base, styles.danger];
      default:          return [...base, styles.primary];
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'primary':   return styles.textPrimary;
      case 'secondary': return styles.textSecondary;
      case 'ghost':     return styles.textGhost;
      case 'danger':    return styles.textDanger;
      default:          return styles.textPrimary;
    }
  };

  return (
    <TouchableWithoutFeedback
      onPress={disabled || loading ? undefined : onPress}
      onPressIn={disabled || loading ? undefined : handlePressIn}
      onPressOut={disabled || loading ? undefined : handlePressOut}
    >
      <Animated.View
        style={[
          ...getContainerStyle(),
          { transform: [{ scale: scaleValue }], opacity: opacityValue },
          disabled && styles.disabled,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'primary' ? Colors.white : Colors.royalBlue}
            size="small"
          />
        ) : children ? (
          children
        ) : (
          <Text style={[styles.text, styles[`textSize_${size}`], getTextStyle(), textStyle]}>
            {title}
          </Text>
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 28,
    marginVertical: 6,
  },

  // ── Sizes ────────────────────────────────
  size_sm: { height: 40, paddingHorizontal: 18 },
  size_md: { height: 52 },
  size_lg: { height: 60, paddingHorizontal: 36 },

  // ── Variants ─────────────────────────────
  primary: {
    backgroundColor: Colors.royalBlue,
    ...Shadows.button,
  },
  secondary: {
    backgroundColor: Colors.pastelLavender,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  danger: {
    backgroundColor: Colors.error,
    ...Shadows.soft,
  },

  // ── Text Colors ──────────────────────────
  text: {
    ...Typography.bodyBold,
    letterSpacing: 0.2,
  },
  textSize_sm: { fontSize: 13 },
  textSize_md: { fontSize: 15 },
  textSize_lg: { fontSize: 17 },
  textPrimary:   { color: Colors.white },
  textSecondary: { color: Colors.royalBlue },
  textGhost:     { color: Colors.black },
  textDanger:    { color: Colors.white },

  disabled: {
    opacity: 0.4,
  },
});
