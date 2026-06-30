import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Shadows } from '../theme/colors';
import { Layout } from '../theme/theme';

/**
 * PremiumCard - A highly polished, modern rounded card matching the mockup design system.
 * 
 * Props:
 *   variant      (string)  - 'default' | 'dark' | 'glass' | 'pastelYellow' | 'pastelPink' | 'pastelBlue' | 'pastelMint' | 'pastelLavender'
 *   style        (object)  - Additional custom styles
 *   children     (node)    - Card contents
 */
export default function PremiumCard({
  children,
  variant = 'default',
  style,
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'default':
        return [styles.default, Shadows.soft];
      case 'dark':
        return [styles.dark, Shadows.card];
      case 'glass':
        return [styles.glass];
      case 'pastelYellow':
        return [{ backgroundColor: Colors.pastelYellow, borderColor: Colors.catYellow, borderWidth: 1 }];
      case 'pastelPink':
        return [{ backgroundColor: Colors.pastelPink, borderColor: Colors.catPink, borderWidth: 1 }];
      case 'pastelBlue':
        return [{ backgroundColor: Colors.pastelBlue, borderColor: Colors.lightBlue, borderWidth: 1 }];
      case 'pastelMint':
        return [{ backgroundColor: Colors.pastelMint, borderColor: Colors.pastelMint, borderWidth: 1 }];
      case 'pastelLavender':
        return [{ backgroundColor: Colors.pastelLavender, borderColor: Colors.border, borderWidth: 1 }];
      default:
        return [styles.default, Shadows.soft];
    }
  };

  return (
    <View style={[styles.card, ...getVariantStyles(), style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.padding.md,
    marginVertical: 8,
  },
  default: {
    backgroundColor: Colors.cardBg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dark: {
    backgroundColor: Colors.darkSurface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  glass: {
    backgroundColor: Colors.glassBg,
    borderWidth: 1.5,
    borderColor: Colors.glassBorder,
  },
});
