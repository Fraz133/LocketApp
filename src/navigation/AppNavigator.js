import React, { useContext } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import { useFonts } from 'expo-font';
import { PlusJakartaSans_500Medium, PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';
import { AppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';

// Import Screens
import WelcomeScreen from '../screens/WelcomeScreen';
import PetCustomizerScreen from '../screens/PetCustomizerScreen';
import WidgetPreviewScreen from '../screens/WidgetPreviewScreen';
import AuthScreen from '../screens/AuthScreen';
import DashboardScreen from '../screens/DashboardScreen';
import FriendsScreen from '../screens/FriendsScreen';

export default function AppNavigator() {
  const { currentScreen } = useContext(AppContext);

  // Load custom premium fonts
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
  });

  const renderScreen = () => {
    switch (currentScreen) {
      case 'WELCOME':
        return <WelcomeScreen />;
      case 'PET_CUSTOMIZER':
        return <PetCustomizerScreen />;
      case 'WIDGET_PREVIEW':
        return <WidgetPreviewScreen />;
      case 'AUTH_WALL':
        return <AuthScreen />;
      case 'DASHBOARD':
        return <DashboardScreen />;
      case 'FRIENDS':
        return <FriendsScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.royalBlue} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <View style={styles.screenWrapper}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  screenWrapper: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
