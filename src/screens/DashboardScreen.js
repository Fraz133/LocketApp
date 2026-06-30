import React, { useState, useContext, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Alert, TextInput, ImageBackground, Animated } from 'react-native';
import { AppContext, PET_TYPES } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumCard from '../components/PremiumCard';
import PremiumInput from '../components/PremiumInput';

export default function DashboardScreen() {
  const {
    user,
    petType,
    accessory,
    petName,
    xp,
    level,
    petMood,
    moodMessage,
    feed,
    sharePhoto,
    setCurrentScreen,
  } = useContext(AppContext);

  const [photoCaption, setPhotoCaption] = useState('');
  const [activeTab, setActiveTab] = useState('HEALTH');

  // Interactive Checklist states
  const [checkedHealth, setCheckedHealth] = useState({ vet: true, grooming: true, medicines: true, vaccination: false });
  const [checkedTraining, setCheckedTraining] = useState({ sit: true, retrieving: false, paw: false });
  const [checkedDiet, setCheckedDiet] = useState({ dry: true, wet: false, bone: false, delicacy: true });

  // Camera simulation state
  const [activeCameraIdx, setActiveCameraIdx] = useState(0);
  const [showPromptsSelector, setShowPromptsSelector] = useState(false);

  // Animation states for interactive tabs
  const tabScale = useRef(new Animated.Value(1)).current;

  // Daily prompt options
  const dailyPrompts = [
    "Morning sunlight",
    "Best angle only",
    "Fresh collar check",
    "Park energy",
    "Nap mode",
    "Walk recap"
  ];

  const mockPetPhotos = [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=600',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600',
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600',
    'https://images.unsplash.com/photo-1537151608828-ea2b117b6281?q=80&w=600',
  ];

  const handleCameraSnap = () => {
    const photoUrl = mockPetPhotos[activeCameraIdx];
    const finalCaption = photoCaption || 'Fresh pet post';
    sharePhoto(photoUrl, finalCaption);
    Alert.alert(
      "Sent to widgets",
      `Sent to your friends' widgets. You earned +35 XP. Keep the streak alive.",
      [{ text: "Nice" }]
    );
    setPhotoCaption('');
    setShowPromptsSelector(false);
  };

  const handleApplyPrompt = (promptText) => {
    setPhotoCaption(promptText);
    setShowPromptsSelector(false);
  };

  const cycleCameraPhoto = () => {
    setActiveCameraIdx((prev) => (prev + 1) % mockPetPhotos.length);
  };

  const getMoodCardVariant = () => {
    switch (petMood) {
      case 'ANGRY': return 'pastelPink';
      case 'SAD': return 'pastelLavender';
      case 'HAPPY':
      default: return 'pastelYellow';
    }
  };

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    Animated.sequence([
      Animated.timing(tabScale, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.spring(tabScale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  };

  const renderCheckIcon = (isChecked) => {
    return (
      <View style={[styles.checkCircle, isChecked && styles.checkCircleActive]}>
        {isChecked && <Text style={styles.checkText}>✓</Text>}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 1. Header (Welcome back & profile badge) */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeBackText}>Welcome back,</Text>
          <Text style={styles.headerUser}>{user ? user.username : 'Sara Smith'}</Text>
        </View>
        <TouchableOpacity style={styles.profileBadge} onPress={() => setCurrentScreen('FRIENDS')}>
          <Image source={{ uri: petType.imageUrl }} style={styles.profileBadgeImage} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* 2. Modern Search Bar (Mockup styling) */}
        <View style={styles.searchBarRow}>
          <View style={styles.searchBarField}>
            <Text style={styles.searchIcon}>Search</Text>
            <TextInput 
              style={styles.searchInput} 
              placeholder="Search pets, packs, and prompts" 
              placeholderTextColor={Colors.grayText}
              editable={false}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn} onPress={() => setCurrentScreen('FRIENDS')}>
            <Text style={styles.filterBtnText}>Filter</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Categories Selection Row */}
        <View style={styles.categoriesRow}>
          {Object.values(PET_TYPES).map((type) => (
            <View key={type.id} style={styles.categoryItemWrapper}>
              <View style={[styles.categoryCircle, { backgroundColor: type.categoryBg }]}>
                <Image source={{ uri: type.imageUrl }} style={styles.categoryCircleImage} />
              </View>
              <Text style={styles.categoryCircleLabel}>
                {type.id === 'dog' ? 'Dogs' : type.id === 'rabbit' ? 'Rabbits' : 'Cats'}
              </Text>
            </View>
          ))}
        </View>

        {/* 4. For You Section (Pastel rounded layout) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>AI prompt ideas</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>

        <View style={styles.forYouRow}>
          {/* Card 1: Prompt idea */}
          <PremiumCard variant="default" style={styles.forYouCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=200' }} style={styles.forYouImg} />
            <Text style={styles.forYouTitle}>Sunbeam remix</Text>
            <Text style={styles.forYouLocation}>Prompt your pet into a warm morning scene</Text>
            <View style={styles.forYouFooter}>
              <Text style={styles.forYouVal}>Use in AI edit</Text>
              <TouchableOpacity style={styles.heartBtn}><Text style={styles.heartBtnTxt}>Save</Text></TouchableOpacity>
            </View>
          </PremiumCard>

          {/* Card 2: Prompt idea */}
          <PremiumCard variant="default" style={styles.forYouCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200' }} style={styles.forYouImg} />
            <Text style={styles.forYouTitle}>Royal pet edit</Text>
            <Text style={styles.forYouLocation}>Add a crown, soft colors, and a bold pose</Text>
            <View style={styles.forYouFooter}>
              <Text style={styles.forYouVal}>Use in AI edit</Text>
              <TouchableOpacity style={styles.heartBtn}><Text style={styles.heartBtnTxt}>Save</Text></TouchableOpacity>
            </View>
          </PremiumCard>
        </View>

        {/* 5. Live Camera Widget Capture Section */}
        <Text style={styles.sectionTitle}>Create a post</Text>
        <PremiumCard variant="default" style={styles.cameraCardOuter}>
          <TouchableOpacity activeOpacity={0.9} onPress={cycleCameraPhoto} style={styles.cameraPreviewCard}>
            <ImageBackground 
              source={{ uri: mockPetPhotos[activeCameraIdx] }} 
              style={styles.cameraImageBg}
              imageStyle={styles.cameraImageBgStyle}
            >
              <View style={styles.captionOverlayContainer}>
                <TextInput
                  style={styles.captionOverlayInput}
                  placeholder="Write a short pet caption"
                  placeholderTextColor="rgba(255,255,255,0.75)"
                  value={photoCaption}
                  onChangeText={setPhotoCaption}
                />
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <View style={styles.carouselDots}>
            {mockPetPhotos.map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.carouselDot, 
                  activeCameraIdx === i ? styles.carouselDotActive : styles.carouselDotInactive
                ]} 
              />
            ))}
          </View>

          <View style={styles.cameraActionBar}>
            <TouchableOpacity 
              style={styles.circleActionBtn} 
              onPress={() => { setPhotoCaption(''); setShowPromptsSelector(false); }}
            >
              <Text style={styles.cancelBtnText}>✕</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.largeSendBtn} onPress={handleCameraSnap}>
              <Text style={styles.sendBtnIconText}>Send</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.circleActionBtn, showPromptsSelector && styles.circleActionBtnActive]} 
              onPress={() => setShowPromptsSelector(prev => !prev)}
            >
              <Text style={styles.promptBtnText}>Aa✦</Text>
            </TouchableOpacity>
          </View>

          {showPromptsSelector && (
            <View style={styles.promptsPanel}>
              <Text style={styles.promptsPanelHeader}>ENHANCE WITH DAILY PROMPTS</Text>
              
              <View style={styles.promptsGrid}>
                {dailyPrompts.map((p, idx) => (
                  <TouchableOpacity 
                    key={idx} 
                    style={styles.promptSelectBtn}
                    onPress={() => handleApplyPrompt(p)}
                  >
                    <Text style={styles.promptSelectBtnTxt}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </PremiumCard>

        {/* 6. Companion Active Status Widget */}
        <PremiumCard variant={getMoodCardVariant()} style={styles.petStatusCard}>
          <View style={styles.statsRow}>
            <View style={styles.petAvatarWrapper}>
              <Image source={{ uri: petType.imageUrl }} style={styles.bigPetImage} />
              {accessory.id !== 'none' && (
                <View style={[styles.accessoryMiniBadge, { backgroundColor: accessory.badgeColor || Colors.pastelPink }]}>
                  <Text style={styles.accessoryMiniBadgeText}>{accessory.label.split(' ')[0]}</Text>
                </View>
              )}
            </View>
            <View style={styles.statsTextContainer}>
              <Text style={styles.petNameText}>{petName.toUpperCase()}</Text>
              <Text style={styles.levelText}>LVL {level} • COMPANION</Text>
              
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.min((xp / (level * 100)) * 100, 100)}%` }]} />
              </View>
              <Text style={styles.xpText}>{xp} / {level * 100} XP TO NEXT LEVEL</Text>
            </View>
          </View>
          <Text style={styles.moodText}>{moodMessage}</Text>
        </PremiumCard>

        {/* 7. Checklist Tabs */}
        <Animated.View style={[styles.tabContainer, { transform: [{ scale: tabScale }] }]}>
          <TouchableOpacity 
            onPress={() => handleTabChange('HEALTH')}
            style={[styles.tabBtn, activeTab === 'HEALTH' && styles.activeTabBtn]}
          >
            <Text style={[styles.tabBtnText, activeTab === 'HEALTH' && styles.activeTabBtnText]}>Health</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => handleTabChange('TRAINING')}
            style={[styles.tabBtn, activeTab === 'TRAINING' && styles.activeTabBtn]}
          >
            <Text style={[styles.tabBtnText, activeTab === 'TRAINING' && styles.activeTabBtnText]}>Training</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => handleTabChange('NUTRITION')}
            style={[styles.tabBtn, activeTab === 'NUTRITION' && styles.activeTabBtn]}
          >
            <Text style={[styles.tabBtnText, activeTab === 'NUTRITION' && styles.activeTabBtnText]}>Nutrition</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* TAB 1: HEALTH VIEW */}
        {activeTab === 'HEALTH' && (
          <View>
            <View style={styles.metaPanelRow}>
              <View style={styles.metaChip}><Text style={styles.metaChipLabel}>Gender</Text><Text style={styles.metaChipVal}>Female</Text></View>
              <View style={styles.metaChip}><Text style={styles.metaChipLabel}>Age</Text><Text style={styles.metaChipVal}>2 years</Text></View>
              <View style={styles.metaChip}><Text style={styles.metaChipLabel}>Weight</Text><Text style={styles.metaChipVal}>7.9 kg</Text></View>
            </View>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Schedule</Text>
              <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
            </View>

            <TouchableOpacity activeOpacity={0.9} onPress={() => setCheckedHealth(prev => ({ ...prev, vet: !prev.vet }))}>
              <PremiumCard variant="pastelPink" style={styles.scheduleCard}>
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleIconWrapper}><Text style={styles.scheduleIconText}>VET</Text></View>
                  <View style={styles.scheduleTextContainer}>
                    <Text style={styles.scheduleTitleText}>Vet visit</Text>
                    <Text style={styles.scheduleSubText}>Dental check</Text>
                  </View>
                  {renderCheckIcon(checkedHealth.vet)}
                </View>
              </PremiumCard>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.9} onPress={() => setCheckedHealth(prev => ({ ...prev, grooming: !prev.grooming }))}>
              <PremiumCard variant="pastelYellow" style={styles.scheduleCard}>
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleIconWrapper}><Text style={styles.scheduleIconText}>✂️</Text></View>
                  <View style={styles.scheduleTextContainer}>
                    <Text style={styles.scheduleTitleText}>Grooming</Text>
                    <Text style={styles.scheduleSubText}>Wash and cut</Text>
                  </View>
                  {renderCheckIcon(checkedHealth.grooming)}
                </View>
              </PremiumCard>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.9} onPress={() => setCheckedHealth(prev => ({ ...prev, medicines: !prev.medicines }))}>
              <PremiumCard variant="pastelBlue" style={styles.scheduleCard}>
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleIconWrapper}><Text style={styles.scheduleIconText}>MED</Text></View>
                  <View style={styles.scheduleTextContainer}>
                    <Text style={styles.scheduleTitleText}>Medicines</Text>
                    <Text style={styles.scheduleSubText}>Antiparasitic tablets</Text>
                  </View>
                  {renderCheckIcon(checkedHealth.medicines)}
                </View>
              </PremiumCard>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.9} onPress={() => setCheckedHealth(prev => ({ ...prev, vaccination: !prev.vaccination }))}>
              <PremiumCard variant="pastelLavender" style={styles.scheduleCardExpanded}>
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleIconWrapper}><Text style={styles.scheduleIconText}>SHOT</Text></View>
                  <View style={styles.scheduleTextContainer}>
                    <Text style={styles.scheduleTitleText}>Vaccination</Text>
                    <Text style={styles.scheduleSubText}>Rabies shot</Text>
                  </View>
                  {renderCheckIcon(checkedHealth.vaccination)}
                </View>
                <Text style={styles.vaccinationDescription}>
                  After vaccination, you will be given a veterinary passport indicating the date and type of vaccine.
                </Text>
                <View style={styles.vaccinationFooter}>
                  <View style={styles.dateBadge}><Text style={styles.dateBadgeText}>17 jun</Text></View>
                  <View style={styles.doctorBadge}>
                    <Text style={styles.doctorBadgeText}>Doctor Turner</Text>
                    <View style={styles.doctorPic}><Text style={styles.doctorPicText}>VET</Text></View>
                  </View>
                </View>
              </PremiumCard>
            </TouchableOpacity>
          </View>
        )}

        {/* TAB 2: TRAINING VIEW */}
        {activeTab === 'TRAINING' && (
          <View>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Activity Tracker</Text>
              <View style={styles.dropdownBtn}>
                <Text style={styles.dropdownBtnText}>month ▾</Text>
              </View>
            </View>

            <PremiumCard variant="default" style={styles.calendarCard}>
              <View style={styles.calendarDaysHeader}>
                <Text style={styles.dayHead}>Mon</Text><Text style={styles.dayHead}>Tue</Text>
                <Text style={styles.dayHead}>Wed</Text><Text style={styles.dayHead}>Thu</Text>
                <Text style={styles.dayHead}>Fri</Text><Text style={styles.dayHead}>Sat</Text>
                <Text style={styles.dayHead}>Sun</Text>
              </View>
              <View style={styles.calendarGrid}>
                <View style={styles.calRow}>
                  <Text style={styles.calNumEmpty}></Text><Text style={styles.calNumEmpty}></Text>
                  <Text style={styles.calNumEmpty}></Text><Text style={styles.calNumEmpty}></Text>
                  <Text style={styles.calNumEmpty}></Text><Text style={[styles.calNum, styles.calGreen]}>1</Text>
                  <Text style={[styles.calNum, styles.calGreen]}>2</Text>
                </View>
                <View style={styles.calRow}>
                  <Text style={styles.calNum}>3</Text><Text style={[styles.calNum, styles.calGreen]}>4</Text>
                  <Text style={[styles.calNum, styles.calGreen]}>5</Text><Text style={[styles.calNum, styles.calGreen]}>6</Text>
                  <Text style={styles.calNum}>7</Text><Text style={[styles.calNum, styles.calBlue]}>8</Text>
                  <Text style={styles.calNum}>9</Text>
                </View>
                <View style={styles.calRow}>
                  <Text style={[styles.calNum, styles.calPink]}>10</Text><Text style={[styles.calNum, styles.calBlue]}>11</Text>
                  <Text style={styles.calNum}>12</Text><Text style={styles.calNum}>13</Text>
                  <Text style={[styles.calNum, styles.calGreen]}>14</Text><Text style={[styles.calNum, styles.calGreen]}>15</Text>
                  <Text style={styles.calNum}>16</Text>
                </View>
              </View>

              <View style={styles.legendRow}>
                <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: Colors.royalBlue}]} /><Text style={styles.legendLabel}>Very high</Text></View>
                <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: Colors.success}]} /><Text style={styles.legendLabel}>High</Text></View>
                <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: Colors.lightBlue}]} /><Text style={styles.legendLabel}>Moderate</Text></View>
                <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: Colors.border}]} /><Text style={styles.legendLabel}>Low</Text></View>
              </View>
            </PremiumCard>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Today's Training</Text>
              <TouchableOpacity style={styles.pillActionBtn}>
                <Text style={styles.pillActionBtnText}>+ Add exercise</Text>
              </TouchableOpacity>
            </View>

            <PremiumCard variant="default" style={styles.checklistCard}>
              <TouchableOpacity style={styles.checkItemRow} onPress={() => setCheckedTraining(prev => ({...prev, sit: !prev.sit}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Exercise: Sit and wait</Text>
                  <Text style={styles.checkItemSubtitle}>10 min • 3 approaches</Text>
                </View>
                {renderCheckIcon(checkedTraining.sit)}
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkItemRow} onPress={() => setCheckedTraining(prev => ({...prev, retrieving: !prev.retrieving}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Exercise: Retrieving</Text>
                  <Text style={styles.checkItemSubtitle}>15 min • 2 approaches</Text>
                </View>
                {renderCheckIcon(checkedTraining.retrieving)}
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkItemRowBorderleess} onPress={() => setCheckedTraining(prev => ({...prev, paw: !prev.paw}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Exercise: Give me your paw</Text>
                  <Text style={styles.checkItemSubtitle}>20 approaches</Text>
                </View>
                {renderCheckIcon(checkedTraining.paw)}
              </TouchableOpacity>
            </PremiumCard>
          </View>
        )}

        {/* TAB 3: NUTRITION VIEW */}
        {activeTab === 'NUTRITION' && (
          <View>
            <View style={styles.daysRow}>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Mon</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>3</Text></View></View>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Tue</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>4</Text></View></View>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Wed</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>5</Text></View></View>
              <View style={[styles.dayCol, styles.dayColActive]}><Text style={styles.dayColLabel}>Thu</Text><View style={[styles.dayColNum, styles.dayColNumActive]}><Text style={styles.dayColNumTxtActive}>6</Text></View></View>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Fri</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>7</Text></View></View>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Sat</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>8</Text></View></View>
              <View style={styles.dayCol}><Text style={styles.dayColLabel}>Sun</Text><View style={styles.dayColNum}><Text style={styles.dayColNumTxt}>9</Text></View></View>
            </View>

            <Text style={styles.sectionHeading}>Macronutrients</Text>
            
            <View style={styles.macroRow}>
              <View style={[styles.macroBar, {backgroundColor: Colors.lightBlue}]}>
                <Text style={styles.macroBarLabel}>Protein</Text>
                <Text style={styles.macroBarVal}>54g</Text>
              </View>
              <View style={[styles.macroBar, {backgroundColor: Colors.pastelPink}]}>
                <Text style={styles.macroBarLabel}>Carbs</Text>
                <Text style={styles.macroBarVal}>32g</Text>
              </View>
              <View style={[styles.macroBar, {backgroundColor: Colors.pastelYellow}]}>
                <Text style={styles.macroBarLabel}>Fat</Text>
                <Text style={styles.macroBarVal}>7g</Text>
              </View>
            </View>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Today's Diet Plan</Text>
            </View>

            <PremiumCard variant="default" style={styles.checklistCard}>
              <TouchableOpacity style={styles.checkItemRow} onPress={() => setCheckedDiet(prev => ({...prev, dry: !prev.dry}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Morning Meal</Text>
                  <Text style={styles.checkItemSubtitle}>Dry food, 100 g</Text>
                </View>
                {renderCheckIcon(checkedDiet.dry)}
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkItemRow} onPress={() => setCheckedDiet(prev => ({...prev, wet: !prev.wet}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Afternoon Meal</Text>
                  <Text style={styles.checkItemSubtitle}>Wet food, 150 g</Text>
                </View>
                {renderCheckIcon(checkedDiet.wet)}
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkItemRow} onPress={() => setCheckedDiet(prev => ({...prev, bone: !prev.bone}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Evening Treat</Text>
                  <Text style={styles.checkItemSubtitle}>Beef bone bone</Text>
                </View>
                {renderCheckIcon(checkedDiet.bone)}
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkItemRowBorderleess} onPress={() => setCheckedDiet(prev => ({...prev, delicacy: !prev.delicacy}))}>
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkItemTitle}>Delicacy Reward</Text>
                  <Text style={styles.checkItemSubtitle}>Used during training sessions</Text>
                </View>
                {renderCheckIcon(checkedDiet.delicacy)}
              </TouchableOpacity>
            </PremiumCard>
          </View>
        )}

        {/* 8. Live Pet History Grid */}
        <Text style={styles.sectionTitle}>Shared History Grid</Text>
        <View style={styles.petHistoryGrid}>
          {feed.map((item) => (
            <View key={item.id} style={styles.petHistoryGridItem}>
              <ImageBackground source={{ uri: item.photoUrl }} style={styles.petHistoryGridImg} imageStyle={styles.petHistoryGridImgStyle}>
                <View style={styles.petHistoryGridCaption}>
                  <Text style={styles.petHistoryGridCaptionText} numberOfLines={1}>
                    {item.message}
                  </Text>
                </View>
              </ImageBackground>
              <Text style={styles.petHistoryGridLabel}>{item.sender.split(' ')[0]} • Just now</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.padding.md,
    paddingTop: 24,
    paddingBottom: 12,
    backgroundColor: Colors.background,
  },
  welcomeBackText: {
    ...Typography.caption,
    fontSize: 13,
    color: Colors.grayText,
    fontWeight: '700',
  },
  headerUser: {
    ...Typography.headerMedium,
    color: Colors.black,
    fontSize: 24,
    marginTop: 2,
  },
  profileBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  profileBadgeImage: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: Layout.padding.md,
    paddingBottom: Layout.padding.xl,
  },
  
  // Search Bar row
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  searchBarField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    fontSize: 13,
    color: Colors.black,
    padding: 0,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnText: {
    fontSize: 16,
  },

  // Categories bubbles
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
  },
  categoryItemWrapper: {
    alignItems: 'center',
  },
  categoryCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: Colors.white,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  categoryCircleImage: {
    width: '100%',
    height: '100%',
  },
  categoryCircleLabel: {
    ...Typography.captionBold,
    color: Colors.black,
    marginTop: 6,
  },

  // For You cards row
  forYouRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  forYouCard: {
    width: '48%',
    padding: 10,
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.white,
    marginVertical: 0,
  },
  forYouImg: {
    width: '100%',
    height: 110,
    borderRadius: Layout.borderRadius.sm,
    marginBottom: 8,
  },
  forYouTitle: {
    ...Typography.bodyBold,
    color: Colors.black,
    fontSize: 14,
  },
  forYouLocation: {
    ...Typography.caption,
    fontSize: 10,
    color: Colors.grayText,
    marginTop: 2,
  },
  forYouFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  forYouVal: {
    ...Typography.bodyBold,
    fontSize: 14,
    color: Colors.royalBlue,
  },
  heartBtn: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBtnTxt: {
    fontSize: 16,
    color: Colors.error,
  },

  // Snapper Card
  cameraCardOuter: {
    padding: Layout.padding.sm,
    backgroundColor: Colors.white,
  },
  cameraPreviewCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cameraImageBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  cameraImageBgStyle: {
    borderRadius: 20,
  },
  captionOverlayContainer: {
    backgroundColor: 'rgba(27, 26, 46, 0.6)',
    borderRadius: 25,
    paddingHorizontal: 20,
    height: 48,
    width: '80%',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  captionOverlayInput: {
    color: Colors.white,
    ...Typography.bodyBold,
    fontSize: 13,
    textAlign: 'center',
    padding: 0,
  },
  carouselDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
  },
  carouselDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
  carouselDotActive: {
    backgroundColor: Colors.black,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  carouselDotInactive: {
    backgroundColor: Colors.grayLight,
  },
  cameraActionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '80%',
    alignSelf: 'center',
    marginTop: 4,
  },
  circleActionBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.pastelBlue,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  circleActionBtnActive: {
    backgroundColor: Colors.pastelPink,
    borderColor: Colors.pastelPink,
  },
  cancelBtnText: {
    fontSize: 18,
    color: Colors.black,
  },
  promptBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.black,
  },
  largeSendBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.royalBlue,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.royalBlue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  sendBtnIconText: {
    fontSize: 24,
  },
  promptsPanel: {
    marginTop: 12,
    width: '100%',
    padding: 12,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  promptsPanelHeader: {
    ...Typography.label,
    fontSize: 10,
    marginBottom: 10,
    color: Colors.grayText,
    textAlign: 'center',
  },
  promptsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  promptSelectBtn: {
    backgroundColor: Colors.pastelLavender,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    margin: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  promptSelectBtnTxt: {
    ...Typography.captionBold,
    fontSize: 10,
    color: Colors.black,
  },

  // Active pet status
  petStatusCard: {
    marginBottom: Layout.padding.md,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(27, 26, 46, 0.05)',
    paddingBottom: 12,
    marginBottom: 8,
  },
  petAvatarWrapper: {
    position: 'relative',
    width: 64,
    height: 64,
    marginRight: 16,
  },
  bigPetImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  accessoryMiniBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  accessoryMiniBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.black,
  },
  statsTextContainer: {
    flex: 1,
  },
  petNameText: {
    ...Typography.headerSmall,
    color: Colors.black,
  },
  levelText: {
    ...Typography.captionBold,
    color: Colors.grayText,
    fontSize: 10,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 4,
    marginVertical: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.royalBlue,
  },
  xpText: {
    ...Typography.captionBold,
    color: Colors.grayText,
    fontSize: 9,
  },
  moodText: {
    ...Typography.bodyBold,
    fontSize: 13,
    color: Colors.black,
  },

  // Shared Pet History Grid
  petHistoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  petHistoryGridItem: {
    width: '48%',
    marginBottom: 16,
  },
  petHistoryGridImg: {
    width: '100%',
    aspectRatio: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 10,
  },
  petHistoryGridImgStyle: {
    borderRadius: 24, 
  },
  petHistoryGridCaption: {
    backgroundColor: 'rgba(27, 26, 46, 0.55)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: '80%',
  },
  petHistoryGridCaptionText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
  },
  petHistoryGridLabel: {
    ...Typography.captionBold,
    color: Colors.black,
    marginTop: 6,
    textAlign: 'center',
  },
  
  // Section Headers
  sectionTitle: {
    ...Typography.headerMedium,
    fontSize: 18,
    marginTop: Layout.padding.md,
    marginBottom: Layout.padding.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  sectionHeading: {
    ...Typography.headerSmall,
    fontSize: 16,
  },
  seeAllText: {
    ...Typography.captionBold,
    color: Colors.royalBlue,
  },

  // Tabs
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.pastelLavender,
    borderRadius: 20,
    padding: 4,
    marginVertical: Layout.padding.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
  },
  activeTabBtn: {
    backgroundColor: Colors.white,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tabBtnText: {
    ...Typography.bodyBold,
    color: Colors.grayText,
    fontSize: 13,
  },
  activeTabBtnText: {
    color: Colors.royalBlue,
  },

  // Health schedule list styles
  metaPanelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Layout.padding.sm,
  },
  metaChip: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  metaChipLabel: {
    ...Typography.caption,
    fontSize: 10,
  },
  metaChipVal: {
    ...Typography.bodyBold,
    fontSize: 13,
    marginTop: 2,
    color: Colors.black,
  },
  scheduleCard: {
    marginVertical: 4,
    padding: 14,
  },
  scheduleCardExpanded: {
    marginVertical: 4,
    padding: 16,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scheduleIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  scheduleIconText: {
    fontSize: 18,
  },
  scheduleTextContainer: {
    flex: 1,
  },
  scheduleTitleText: {
    ...Typography.bodyBold,
    fontSize: 15,
    color: Colors.black,
  },
  scheduleSubText: {
    ...Typography.captionBold,
    color: Colors.grayText,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.grayLight,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  checkCircleActive: {
    backgroundColor: Colors.royalBlue,
    borderColor: Colors.royalBlue,
  },
  checkText: {
    fontSize: 12,
    fontWeight: '900',
    color: Colors.white,
  },
  vaccinationDescription: {
    ...Typography.body,
    fontSize: 13,
    marginTop: 12,
    lineHeight: 18,
    color: Colors.grayText,
  },
  vaccinationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(27,26,46,0.05)',
    paddingTop: 12,
  },
  dateBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dateBadgeText: {
    ...Typography.captionBold,
    color: Colors.black,
    fontSize: 10,
  },
  doctorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    paddingLeft: 12,
    paddingRight: 4,
    paddingVertical: 4,
    borderRadius: 20,
  },
  doctorBadgeText: {
    ...Typography.captionBold,
    color: Colors.black,
    fontSize: 10,
    marginRight: 8,
  },
  doctorPic: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Training activity calendar
  calendarCard: {
    padding: 12,
    backgroundColor: Colors.white,
  },
  calendarDaysHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: 8,
    marginBottom: 8,
  },
  dayHead: {
    ...Typography.captionBold,
    fontSize: 10,
    color: Colors.grayLight,
    width: 32,
    textAlign: 'center',
  },
  calendarGrid: {
    paddingVertical: 4,
  },
  calRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 4,
  },
  calNum: {
    ...Typography.captionBold,
    fontSize: 11,
    width: 32,
    height: 32,
    borderRadius: 16,
    textAlign: 'center',
    lineHeight: 32,
    backgroundColor: Colors.background,
    color: Colors.grayText,
  },
  calNumEmpty: {
    width: 32,
    height: 32,
  },
  calGreen: {
    backgroundColor: Colors.pastelMint,
    color: Colors.success,
  },
  calPink: {
    backgroundColor: Colors.pastelPink,
    color: Colors.error,
  },
  calBlue: {
    backgroundColor: Colors.pastelBlue,
    color: Colors.royalBlue,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  legendLabel: {
    ...Typography.captionBold,
    fontSize: 9,
    color: Colors.grayText,
  },
  dropdownBtn: {
    backgroundColor: Colors.pastelLavender,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dropdownBtnText: {
    ...Typography.captionBold,
    color: Colors.royalBlue,
  },
  checklistCard: {
    paddingVertical: 6,
    backgroundColor: Colors.white,
  },
  checkItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  checkItemRowBorderleess: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  checkTextCol: {
    flex: 1,
  },
  checkItemTitle: {
    ...Typography.bodyBold,
    fontSize: 14,
    color: Colors.black,
  },
  checkItemSubtitle: {
    ...Typography.caption,
    marginTop: 2,
  },
  pillActionBtn: {
    backgroundColor: Colors.pastelLavender,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  pillActionBtnText: {
    ...Typography.captionBold,
    color: Colors.royalBlue,
  },

  // Diet Macronutrients
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: Layout.padding.sm,
  },
  dayCol: {
    alignItems: 'center',
  },
  dayColLabel: {
    ...Typography.captionBold,
    fontSize: 10,
    marginBottom: 4,
  },
  dayColNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayColActive: {
    borderColor: Colors.royalBlue,
  },
  dayColNumActive: {
    backgroundColor: Colors.royalBlue,
  },
  dayColNumTxt: {
    ...Typography.bodyBold,
    fontSize: 12,
    color: Colors.grayText,
  },
  dayColNumTxtActive: {
    ...Typography.bodyBold,
    fontSize: 12,
    color: Colors.white,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Layout.padding.sm,
  },
  macroBar: {
    flex: 1,
    height: 100,
    borderRadius: 20,
    padding: 12,
    justifyContent: 'flex-end',
    marginHorizontal: 4,
  },
  macroBarLabel: {
    ...Typography.captionBold,
    fontSize: 10,
    color: Colors.black,
  },
  macroBarVal: {
    ...Typography.headerMedium,
    fontSize: 18,
    color: Colors.black,
    marginTop: 2,
  },
});
