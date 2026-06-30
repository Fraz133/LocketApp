import React, { useContext, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Image, Dimensions, Animated } from 'react-native';
import { AppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumCard from '../components/PremiumCard';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const { setCurrentScreen } = useContext(AppContext);
  const floatAnim = useRef(new Animated.Value(0)).current;

  // Gentle float animation for the pet/widget onboarding illustration
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -12,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [floatAnim]);

  return (
    <View style={styles.container}>
      {/* Top Section - Bright pet-first illustration space */}
      <View style={styles.illustrationSection}>
        <Animated.View style={[styles.imageWrapper, { transform: [{ translateY: floatAnim }] }]}>
          <Image 
            source={require('../assets/pets/onboarding_illustration.png')} 
            style={styles.illustrationImage}
            resizeMode="contain"
          />
        </Animated.View>
      </View>

      {/* Bottom Panel - Rounded cream card */}
      <View style={styles.cardPanel}>
        <View style={styles.notchIndicator} />
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>Pet photos that live on the home screen</Text>
          <Text style={styles.description}>
            Share pet posts, remix them with AI, and keep your pack close with a beautiful widget-first experience.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <PremiumButton
            title="Get Started"
            variant="primary"
            size="lg"
            onPress={() => setCurrentScreen('PET_CUSTOMIZER')}
          />
          
          <PremiumButton
            title="Sign in"
            variant="secondary"
            size="lg"
            onPress={() => setCurrentScreen('AUTH_WALL')}
            style={styles.loginBtn}
          />
        </View>

        {/* Elegant Minimal Accent */}
        <Text style={styles.footerAccent}>PawLoop • pet posts, widgets, and AI edits</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  illustrationSection: {
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.pastelYellow,
    borderBottomLeftRadius: Layout.borderRadius.xxl,
    borderBottomRightRadius: Layout.borderRadius.xxl,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: width * 0.85,
    height: '75%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  cardPanel: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: Layout.padding.lg,
    paddingTop: 16,
    paddingBottom: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notchIndicator: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.border,
    marginBottom: 16,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    ...Typography.displayBig,
    textAlign: 'center',
    color: Colors.black,
    marginBottom: 12,
  },
  description: {
    ...Typography.body,
    textAlign: 'center',
    color: Colors.grayText,
    paddingHorizontal: Layout.padding.sm,
    lineHeight: 20,
  },
  buttonContainer: {
    width: '100%',
  },
  loginBtn: {
    marginTop: 8,
  },
  footerAccent: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.grayLight,
    marginTop: 8,
  },
});
