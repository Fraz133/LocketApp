import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, ImageBackground } from 'react-native';
import { AppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumCard from '../components/PremiumCard';

export default function WidgetPreviewScreen() {
  const { 
    setCurrentScreen, 
    petType, 
    accessory, 
    petName,
    screenTimeHours,
    setScreenTimeHours,
    petMood,
  } = useContext(AppContext);

  // Streak simulation state
  const [streakCount, setStreakCount] = useState(6);

  const getPetImage = () => {
    return petType.imageUrl;
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Widget preview</Text>
      <Text style={styles.subtitle}>See how your pet looks as a live widget on a home screen.</Text>

      {/* Simulated Smartphone Home Screen (Modern iOS style) */}
      <View style={styles.phoneFrame}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400' }} 
          style={styles.phoneScreen}
          imageStyle={styles.phoneScreenImage}
        >
          {/* Status bar */}
          <View style={styles.phoneStatusBar}>
            <Text style={styles.statusBarText}>09:41</Text>
            <Text style={styles.statusBarText}>signal battery</Text>
          </View>

          {/* Simulated App Icons & Widget Layout (Matching iOS grid) */}
          <View style={styles.widgetGridRow}>
            {/* The modern iOS-style pet widget */}
            <View style={styles.widgetContainer}>
              <ImageBackground 
                source={{ uri: getPetImage() }}
                style={styles.petWidget}
                imageStyle={styles.petWidgetImg}
              >
                {/* Top-Left Streak Badge */}
                <View style={styles.streakBadge}>
                  <Text style={styles.streakText}>#{streakCount}</Text>
                </View>

                {/* Bottom Overlay Info (Initials & Witty Cap Pill) */}
                <View style={styles.widgetFooter}>
                  <View style={styles.initialsCircle}>
                    <Text style={styles.initialsText}>
                      {petName.split(' ').map(n => n.charAt(0)).join('').toUpperCase()}
                    </Text>
                  </View>
                  
                  <View style={styles.captionPill}>
                    <Text style={styles.captionPillText} numberOfLines={1}>
                      {petMood === 'ANGRY' ? 'Take a break' : petMood === 'SAD' ? 'Need a fresh post' : 'All good'}
                    </Text>
                  </View>
                </View>
              </ImageBackground>
              <Text style={styles.widgetLabel}>PawLoop</Text>
            </View>

            {/* Right side - 2 standard iOS App Icons */}
            <View style={styles.rightAppColumn}>
              <View style={styles.appIconWrapper}>
                <View style={[styles.appIcon, { backgroundColor: '#7DD3FC' }]}>
                  <Text style={styles.appEmojiPlaceholder}>W</Text>
                </View>
                <Text style={styles.appLabel}>Weather</Text>
              </View>
              
              <View style={styles.appIconWrapper}>
                <View style={[styles.appIcon, { backgroundColor: '#C084FC' }]}>
                  <Text style={styles.appEmojiPlaceholder}>S</Text>
                </View>
                <Text style={styles.appLabel}>Shortcuts</Text>
              </View>
            </View>
          </View>

          {/* Standard App Icons Row */}
          <View style={styles.iconRow}>
            <View style={styles.appIconWrapper}>
              <View style={styles.appIcon}><Text style={styles.appIconText}>Contacts</Text></View>
              <Text style={styles.appLabel}>Contacts</Text>
            </View>
            <View style={styles.appIconWrapper}>
              <View style={styles.appIcon}><Text style={styles.appIconText}>Files</Text></View>
              <Text style={styles.appLabel}>Files</Text>
            </View>
            <View style={styles.appIconWrapper}>
              <View style={styles.appIcon}><Text style={styles.appIconText}>Stocks</Text></View>
              <Text style={styles.appLabel}>Stocks</Text>
            </View>
            <View style={styles.appIconWrapper}>
              <View style={styles.appIcon}><Text style={styles.appIconText}>Fitness</Text></View>
              <Text style={styles.appLabel}>Fitness</Text>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Simulator Controls */}
      <Text style={styles.controlHeader}>Simulate behavior state</Text>
      
      <View style={styles.controlsRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setScreenTimeHours(0.5)}
          style={[
            styles.controlBtn,
            screenTimeHours <= 1 && styles.activeControlBtn
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.error }]} />
          <Text style={styles.controlBtnText}>0.5 hours active</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setScreenTimeHours(3)}
          style={[
            styles.controlBtn,
            (screenTimeHours > 1 && screenTimeHours < 5) && styles.activeControlBtn
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.success }]} />
          <Text style={styles.controlBtnText}>3.0 hours active</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setScreenTimeHours(6)}
          style={[
            styles.controlBtn,
            screenTimeHours >= 5 && styles.activeControlBtn
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.royalBlue }]} />
          <Text style={styles.controlBtnText}>6.0 hours active</Text>
        </TouchableOpacity>
      </View>

      {/* Next Step */}
      <View style={styles.actions}>
        <PremiumButton
          title="Activate Live Widget"
          variant="primary"
          onPress={() => setCurrentScreen('AUTH_WALL')}
        />
        <TouchableOpacity 
          style={styles.backLink}
          onPress={() => setCurrentScreen('PET_CUSTOMIZER')}
        >
          <Text style={styles.backLinkText}>← Edit pet</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.background,
    padding: Layout.padding.lg,
  },
  title: {
    ...Typography.headerBig,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    textAlign: 'center',
    color: Colors.grayText,
    marginBottom: Layout.padding.lg,
  },
  phoneFrame: {
    borderWidth: 10,
    borderColor: Colors.darkSurface,
    borderRadius: 44,
    padding: 6,
    backgroundColor: '#000000',
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.15,
    shadowRadius: 30,
    elevation: 8,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 320,
    marginBottom: Layout.padding.lg,
  },
  phoneScreen: {
    borderRadius: 36,
    padding: 14,
    aspectRatio: 9 / 16,
    justifyContent: 'space-between',
  },
  phoneScreenImage: {
    borderRadius: 36,
  },
  phoneStatusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 4,
  },
  statusBarText: {
    fontSize: 12,
    fontWeight: '900',
    color: Colors.white,
  },
  widgetGridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  widgetContainer: {
    width: 130,
    alignItems: 'center',
  },
  petWidget: {
    width: 130,
    height: 130,
    borderRadius: 28, 
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: 8,
  },
  petWidgetImg: {
    borderRadius: 28,
  },
  streakBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  streakText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '900',
  },
  widgetFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  initialsCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  initialsText: {
    color: Colors.white,
    fontSize: 8,
    fontWeight: '900',
  },
  captionPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flex: 1,
    marginLeft: 6,
  },
  captionPillText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
  },
  widgetLabel: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 4,
  },
  rightAppColumn: {
    justifyContent: 'space-around',
    width: 64,
  },
  appIconWrapper: {
    alignItems: 'center',
    marginVertical: 4,
  },
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  appEmojiPlaceholder: {
    fontSize: 20,
  },
  appIconText: {
    fontSize: 7,
    fontWeight: '800',
    color: '#6B7280',
  },
  appLabel: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 10,
  },
  controlHeader: {
    ...Typography.headerSmall,
    marginTop: Layout.padding.sm,
    marginBottom: Layout.padding.xs,
  },
  controlsRow: {
    marginBottom: Layout.padding.lg,
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Layout.borderRadius.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    backgroundColor: Colors.white,
  },
  activeControlBtn: {
    borderColor: Colors.royalBlue,
    backgroundColor: Colors.pastelBlue,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  controlBtnText: {
    ...Typography.bodyBold,
    color: Colors.black,
  },
  actions: {
    marginTop: Layout.padding.sm,
  },
  backLink: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  backLinkText: {
    ...Typography.bodyBold,
    color: Colors.royalBlue,
  },
});
