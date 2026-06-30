import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { AppContext, MOCK_FRIENDS } from '../context/AppContext';
import { Colors } from '../theme/colors';
import { Typography, Layout } from '../theme/theme';
import PremiumButton from '../components/PremiumButton';
import PremiumCard from '../components/PremiumCard';
import PremiumInput from '../components/PremiumInput';
import SocialGrid from '../components/SocialGrid';

export default function FriendsScreen() {
  const { setCurrentScreen } = useContext(AppContext);
  const [searchTag, setSearchTag] = useState('');
  const [friendsList, setFriendsList] = useState(MOCK_FRIENDS);
  const [isScanningContacts, setIsScanningContacts] = useState(false);

  const handleAddFriend = () => {
    if (!searchTag.trim()) {
      Alert.alert("Error", "Enter a username tag.");
      return;
    }
    const newFriend = {
      id: 'friend-' + Date.now(),
      username: searchTag.toLowerCase().replace('@', ''),
      name: searchTag,
      imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=100',
      petType: 'DOG',
      isConnected: true
    };
    setFriendsList(prev => [...prev, newFriend]);
    Alert.alert("Pack member added", `@${newFriend.username} is now linked to your widget feed.`);
    setSearchTag('');
  };

  const simulateScanContacts = () => {
    setIsScanningContacts(true);
    setTimeout(() => {
      setIsScanningContacts(false);
      setFriendsList(prev => {
        return prev.map(f => ({ ...f, isConnected: true }));
      });
      Alert.alert(
        "Contacts scanned",
        "Found 1 friend already on PawLoop. Auto-added Jess (bunny_bounce) to your pack."
      );
    }, 1500);
  };

  const simulateSocialShare = (platform) => {
    Alert.alert(
      `Sharing to ${platform.toUpperCase()}`,
      `Custom canvas generated. \n\n"Come check out my pet widget on PawLoop." \n\nYour story canvas is ready.`,
      [{ text: "Sick!" }]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>My pack</Text>
      <Text style={styles.subtitle}>Link widgets with your crew to exchange pet photos instantly.</Text>

      {/* Social Links Grid */}
      <Text style={styles.sectionTitle}>Share links</Text>
      <View style={styles.socialGridWrapper}>
        <SocialGrid />
      </View>

      {/* Add Friends Input */}
      <PremiumCard variant="default" style={styles.addCard}>
        <PremiumInput
          label="Search by username tag"
          placeholder="e.g. dog_master"
          value={searchTag}
          onChangeText={setSearchTag}
          autoCapitalize="none"
        />
        <PremiumButton
          title="Add to Pack"
          variant="primary"
          onPress={handleAddFriend}
        />
      </PremiumCard>

      {/* Contacts permission scanner */}
      <PremiumCard variant="default" style={styles.contactsCard}>
        <Text style={styles.cardHeader}>Contacts finder</Text>
        <Text style={styles.cardDesc}>
          Find out who in your contacts is already sharing pet photos on PawLoop.
        </Text>
        <PremiumButton
          title={isScanningContacts ? "Scanning..." : "Scan contacts"}
          variant="secondary"
          onPress={simulateScanContacts}
        />
      </PremiumCard>

      {/* Invite Links Row */}
      <Text style={styles.sectionTitle}>Invite more friends</Text>
      <View style={styles.socialRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => simulateSocialShare('Snapchat')}
          style={[styles.socialButton, { backgroundColor: '#FFFC00' }]}
        >
          <Text style={styles.socialBtnText}>SNAPCHAT</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => simulateSocialShare('Instagram')}
          style={[styles.socialButton, { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border }]}
        >
          <Text style={[styles.socialBtnText, { color: Colors.black }]}>INSTAGRAM</Text>
        </TouchableOpacity>
      </View>

      {/* Active Pack List */}
      <Text style={styles.sectionTitle}>Active connections</Text>
      {friendsList.map((friend) => (
        <View key={friend.id} style={styles.friendItem}>
          <Image source={{ uri: friend.imageUrl }} style={styles.friendProfileImage} />
          <View style={styles.friendInfo}>
            <Text style={styles.friendName}>{friend.name}</Text>
            <Text style={styles.friendTag}>@{friend.username}</Text>
          </View>
          <View style={[
            styles.statusBadge, 
            { backgroundColor: friend.isConnected ? Colors.pastelYellow : Colors.pastelLavender }
          ]}>
            <Text style={styles.statusText}>
              {friend.isConnected ? 'ACTIVE' : 'PENDING'}
            </Text>
          </View>
        </View>
      ))}

      {/* Footer Nav */}
      <PremiumButton
        title="← Back to dashboard"
        variant="ghost"
        onPress={() => setCurrentScreen('DASHBOARD')}
        style={styles.backBtn}
      />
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
  socialGridWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  addCard: {
    marginBottom: Layout.padding.md,
    backgroundColor: Colors.white,
  },
  contactsCard: {
    marginBottom: Layout.padding.md,
    backgroundColor: Colors.white,
  },
  cardHeader: {
    ...Typography.headerSmall,
  },
  cardDesc: {
    ...Typography.body,
    marginVertical: 8,
    lineHeight: 18,
    color: Colors.grayText,
  },
  sectionTitle: {
    ...Typography.headerSmall,
    marginTop: Layout.padding.md,
    marginBottom: Layout.padding.sm,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Layout.padding.md,
  },
  socialButton: {
    flex: 1,
    height: 52,
    borderRadius: Layout.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  socialBtnText: {
    ...Typography.bodyBold,
    color: Colors.black,
    letterSpacing: 0.2,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.borderRadius.md,
    padding: 12,
    marginVertical: 4,
    shadowColor: '#3B3B8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  friendProfileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    ...Typography.bodyBold,
  },
  friendTag: {
    ...Typography.captionBold,
    color: Colors.grayText,
  },
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  statusText: {
    ...Typography.captionBold,
    fontSize: 9,
    color: Colors.black,
  },
  backBtn: {
    marginTop: Layout.padding.xl,
  },
});
