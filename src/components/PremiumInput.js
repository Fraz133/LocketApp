import React, { useState, useRef } from 'react';
import { TextInput, StyleSheet, View, Text, Animated } from 'react-native';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';

/**
 * PremiumInput - A beautifully polished GenZ text input field with animated focus rings.
 *
 * Props:
 *   label          (string)   - Field label displayed above input
 *   placeholder    (string)   - Input placeholder text
 *   value          (string)   - Current input value
 *   onChangeText   (func)     - Callback on text change
 *   secureTextEntry (bool)    - Secure input option (password)
 *   keyboardType   (string)   - Type of keyboard
 *   autoCapitalize (string)   - Auto capitalization setting
 *   style          (object)   - Outer container styling
 *   inputStyle     (object)   - TextInput element styling
 */
export default function PremiumInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  style,
  inputStyle,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const focusAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false, // Animating borderColor/borderWidth/shadow
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  // Interpolate borders and shadow for active state focus
  const borderHex = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border, Colors.royalBlue],
  });

  const borderThickness = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1.5, 2.0],
  });

  const bgHex = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.white, '#FAF9FF'],
  });

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Animated.View
        style={[
          styles.inputContainer,
          {
            backgroundColor: bgHex,
            borderColor: borderHex,
            borderWidth: borderThickness,
          },
        ]}
      >
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={Colors.grayLight}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    width: '100%',
  },
  label: {
    ...Typography.bodyBold,
    marginBottom: 6,
    color: Colors.black,
    fontSize: 13,
  },
  inputContainer: {
    height: 52,
    borderRadius: Layout.borderRadius.md,
    paddingHorizontal: Layout.padding.md,
    justifyContent: 'center',
    shadowColor: Colors.royalBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
  },
  input: {
    ...Typography.body,
    color: Colors.black,
    fontSize: 14,
    padding: 0,
  },
});
