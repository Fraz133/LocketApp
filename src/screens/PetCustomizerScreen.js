import React, { useContext, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Image, Animated } from 'react-native';
import { AppContext, PET_TYPES, ACCESSORIES } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumCard from '../components/PremiumCard';
import PremiumInput from '../components/PremiumInput';

export default function PetCustomizerScreen() {
  const { 
    setCurrentScreen, 
    petType, 
    setPetType, 
    accessory, 
    setAccessory,
    petName,
    setPetName
  } = useContext(AppContext);

  // Animation values for interactive selection feed
  const selectScale = useRef(new Animated.Value(1)).current;

  const handleSelectCompanion = (type) => {
    setPetType(type);
    // Visual trigger pulse
    Animated.sequence([
      Animated.timing(selectScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.spring(selectScale, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
  };

  const handleNext = () => {
    if (!petName.trim()) {
      Alert.alert(
        "Name needed", 
        "Your pet needs a name before we build the pack profile.",
        [{ text: "Got it" }]
      );
      return;
    }
    setCurrentScreen('WIDGET_PREVIEW');
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Design your pet profile</Text>
      <Text style={styles.subtitle}>Choose a pet, add a style, and build the first version of your widget identity.</Text>

      {/* Live Preview Card */}
      <PremiumCard variant="default" style={styles.previewCard}>
        <View style={styles.previewContent}>
          <View style={styles.previewImageContainer}>
            <Image source={{ uri: petType.imageUrl }} style={styles.previewImage} />
            {accessory.id !== 'none' && (
              <View style={[styles.accessoryBadge, { backgroundColor: accessory.badgeColor || Colors.pastelPink }]}>
                <Text style={styles.accessoryBadgeText}>{accessory.label}</Text>
              </View>
            )}
          </View>
          
          <Text style={styles.previewName}>{petName || 'Unnamed Pet'}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>LEVEL 1 • PET PROFILE</Text>
          </View>
        </View>
      </PremiumCard>

      {/* Name Input */}
      <PremiumInput
        label="Pet name"
        placeholder="e.g. Mochi"
        value={petName}
        onChangeText={setPetName}
      />

      {/* Choose Companion */}
      <Text style={styles.sectionTitle}>1. Choose Companion</Text>
      <View style={styles.optionsRow}>
        {Object.values(PET_TYPES).map((type) => {
          const isSelected = petType.id === type.id;
          return (
            <TouchableOpacity
              key={type.id}
              activeOpacity={0.8}
              onPress={() => handleSelectCompanion(type)}
              style={[
                styles.optionItem,
                isSelected && styles.selectedOptionItem
              ]}
            >
              <View style={[styles.optionCircle, { backgroundColor: type.categoryBg }]}>
                <Image source={{ uri: type.imageUrl }} style={styles.optionCircleImage} />
              </View>
              <Text style={styles.optionLabel}>{type.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Choose Accessories */}
      <Text style={styles.sectionTitle}>2. Choose style</Text>
      <View style={styles.optionsRowGrid}>
        {Object.values(ACCESSORIES).map((acc) => {
          const isSelected = accessory.id === acc.id;
          return (
            <TouchableOpacity
              key={acc.id}
              activeOpacity={0.8}
              onPress={() => setAccessory(acc)}
              style={[
                styles.gridItem,
                isSelected && styles.selectedGridItem
              ]}
            >
              <View style={[styles.accessoryCircle, { backgroundColor: acc.badgeColor || Colors.pastelBlue }]}>
                <Text style={styles.accessoryLetter}>
                  {acc.id === 'none' ? 'None' : acc.label}
                </Text>
              </View>
              <Text style={styles.gridLabel}>{acc.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Actions */}
      <View style={styles.buttonContainer}>
        <PremiumButton
          title="Preview Widget"
          variant="primary"
          onPress={handleNext}
        />
        <TouchableOpacity 
          style={styles.backLink}
          onPress={() => setCurrentScreen('WELCOME')}
        >
          <Text style={styles.backLinkText}>← Back</Text>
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
  previewCard: {
    marginBottom: Layout.padding.md,
    backgroundColor: Colors.white,
    borderColor: Colors.border,
  },
  previewContent: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  previewImageContainer: {
    position: 'relative',
    width: 130,
    height: 130,
  },
  previewImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2.5,
    borderColor: Colors.border,
  },
  accessoryBadge: {
    position: 'absolute',
    bottom: -6,
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Layout.borderRadius.sm,
    borderWidth: 1.5,
    borderColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  accessoryBadgeText: {
    ...Typography.captionBold,
    fontSize: 9,
    color: Colors.black,
  },
  previewName: {
    ...Typography.headerMedium,
    marginTop: 18,
    textAlign: 'center',
  },
  badge: {
    backgroundColor: Colors.pastelLavender,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
  },
  badgeText: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.royalBlue,
  },
  sectionTitle: {
    ...Typography.headerSmall,
    marginTop: Layout.padding.md,
    marginBottom: Layout.padding.sm,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Layout.padding.md,
  },
  optionItem: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: Layout.borderRadius.md,
    paddingVertical: Layout.padding.md,
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  selectedOptionItem: {
    borderColor: Colors.royalBlue,
    borderWidth: 2,
    shadowColor: Colors.royalBlue,
    shadowOpacity: 0.08,
  },
  optionCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  optionCircleImage: {
    width: '100%',
    height: '100%',
  },
  optionLabel: {
    ...Typography.captionBold,
    color: Colors.black,
    marginTop: 8,
  },
  optionsRowGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Layout.padding.lg,
  },
  gridItem: {
    width: '48%',
    marginVertical: 6,
    borderRadius: Layout.borderRadius.md,
    paddingVertical: Layout.padding.md,
    alignItems: 'center',
    justifyContent: 'center',
    height: 110,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  selectedGridItem: {
    borderColor: Colors.royalBlue,
    borderWidth: 2,
    shadowColor: Colors.royalBlue,
    shadowOpacity: 0.08,
  },
  accessoryCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accessoryLetter: {
    fontSize: 18,
  },
  gridLabel: {
    ...Typography.captionBold,
    color: Colors.black,
    marginTop: 8,
  },
  buttonContainer: {
    marginTop: Layout.padding.md,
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
