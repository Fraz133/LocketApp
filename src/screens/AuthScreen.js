import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumInput from '../components/PremiumInput';
import PremiumCard from '../components/PremiumCard';

export default function AuthScreen() {
  const { registerUser, setCurrentScreen } = useContext(AppContext);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(false);

  const handleAuthAction = () => {
    if (isLogin) {
      if (!email.trim() || !password.trim()) {
        Alert.alert("Error", "Fill out all fields.");
        return;
      }
      registerUser(email, email.split('@')[0]);
    } else {
      if (!username.trim() || !email.trim() || !password.trim()) {
        Alert.alert("Error", "Fill out all the fields.");
        return;
      }
      registerUser(email, username);
    }
  };

  const handleOAuth = (provider) => {
    const mockUsername = username.trim() || `companion_${Math.floor(Math.random() * 1000)}`;
    registerUser(`${mockUsername}@example.com`, mockUsername);
  };

  return (
    <View style={styles.container}>
      {/* Top Banner - Lavender Gradient Accent */}
      <View style={styles.headerSection}>
          <Text style={styles.brandingHeader}>PawLoop</Text>
        <Text style={styles.brandingSub}>
            {isLogin ? 'Sign in to keep your pack in sync' : 'Create your account to unlock sharing'}
        </Text>
      </View>

      {/* Bottom Panel - Rounded White Card */}
      <View style={styles.cardPanel}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.panelTitle}>{isLogin ? 'Sign In' : 'Create Account'}</Text>
          
          {/* Social Connects */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} onPress={() => handleOAuth('Google')}>
              <Text style={styles.socialBtnTxt}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} onPress={() => handleOAuth('Apple')}>
              <Text style={styles.socialBtnTxt}>Apple</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.line} />
          </View>

          {/* Inputs */}
          {!isLogin && (
            <PremiumInput
              label="What should we call you?"
              placeholder="e.g. Alex"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          )}

          <PremiumInput
            label="Email"
            placeholder="email@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <PremiumInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            autoCapitalize="none"
          />

          {/* Main CTA button */}
          <PremiumButton
            title={isLogin ? "Sign In" : "Create Account"}
            variant="primary"
            onPress={handleAuthAction}
            style={styles.ctaBtn}
          />

          {/* Toggle Mode */}
          <TouchableOpacity style={styles.toggleModeLink} onPress={() => setIsLogin(prev => !prev)}>
            <Text style={styles.toggleModeText}>
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipBtn}
            onPress={() => setCurrentScreen('WIDGET_PREVIEW')}
          >
            <Text style={styles.skipBtnText}>← Go back to preview</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pastelYellow,
  },
  headerSection: {
    flex: 0.6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Layout.padding.lg,
  },
  brandingHeader: {
    ...Typography.displayBig,
    fontSize: 40,
    color: Colors.black,
  },
  brandingSub: {
    ...Typography.caption,
    color: Colors.grayText,
    marginTop: 6,
    textAlign: 'center',
  },
  cardPanel: {
    flex: 1.8,
    backgroundColor: Colors.white,
    borderTopLeftRadius: Layout.borderRadius.xxl,
    borderTopRightRadius: Layout.borderRadius.xxl,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 10,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: Layout.padding.lg,
    paddingTop: 32,
    paddingBottom: 40,
  },
  panelTitle: {
    ...Typography.headerMedium,
    color: Colors.black,
    marginBottom: 20,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: Layout.borderRadius.sm,
    backgroundColor: Colors.pastelBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  socialBtnTxt: {
    ...Typography.bodyBold,
    color: Colors.black,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  line: {
    flex: 1,
    height: 1.5,
    backgroundColor: Colors.border,
  },
  dividerText: {
    ...Typography.label,
    fontSize: 10,
    marginHorizontal: 12,
    color: Colors.grayLight,
  },
  ctaBtn: {
    marginTop: 16,
  },
  toggleModeLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  toggleModeText: {
    ...Typography.bodyBold,
    color: Colors.royalBlue,
  },
  skipBtn: {
    marginTop: 24,
    alignItems: 'center',
  },
  skipBtnText: {
    ...Typography.caption,
    color: Colors.grayText,
    textDecorationLine: 'underline',
  },
});
