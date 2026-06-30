import React, { createContext, useState, useEffect } from 'react';
import { Colors } from '../theme/colors';

export const AppContext = createContext();

// Emoji-free pet definitions using high-quality Unsplash images matching the mockup
export const PET_TYPES = {
  DOG: { 
    id: 'dog', 
    name: 'Sunny Pup', 
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=200',
    categoryBg: '#FFEFA6', // Yellow circle
  },
  CAT: { 
    id: 'cat', 
    name: 'Miso Cat', 
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200',
    categoryBg: '#EAE5E3', // Brown circle
  },
  RABBIT: { 
    id: 'rabbit', 
    name: 'Boba Bun', 
    imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=200',
    categoryBg: '#FFD2E9', // Pink circle
  },
};

export const ACCESSORIES = {
  NONE: { id: 'none', name: 'Standard Style', label: 'None' },
  CROWN: { id: 'crown', name: 'Royal Crown', label: 'CROWN', badgeColor: '#FEE180' },
  GLASSES: { id: 'glasses', name: 'Cool Shades', label: 'SHADES', badgeColor: '#8CE3FF' },
  BOWTIE: { id: 'bowtie', name: 'Gentle Bow', label: 'BOW', badgeColor: '#FF85D3' },
  HAT: { id: 'hat', name: 'Party Hat', label: 'HAT', badgeColor: '#99F08C' },
};

export const MOCK_FRIENDS = [
  { id: '1', username: 'skater_pup', name: 'Sarah', petType: 'DOG', imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=100', isConnected: true },
  { id: '2', username: 'cat_lord', name: 'David', petType: 'CAT', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=100', isConnected: true },
  { id: '3', username: 'bunny_bounce', name: 'Jess', petType: 'RABBIT', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=100', isConnected: false },
];

export const AppProvider = ({ children }) => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState('WELCOME');
  
  // User Authentication State
  const [user, setUser] = useState(null);

  // Guest Local State
  const [petType, setPetType] = useState(PET_TYPES.DOG);
  const [accessory, setAccessory] = useState(ACCESSORIES.NONE);
  const [petName, setPetName] = useState('Mochi');
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [screenTimeHours, setScreenTimeHours] = useState(2);

  // Social Feed state (100% Emoji-free)
  const [feed, setFeed] = useState([
    {
      id: 'init-1',
      sender: 'David (cat_lord)',
      photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400',
      timestamp: '2 hours ago',
      petName: 'Miso Cat',
      accessoryName: 'Shades',
      message: 'Landed a perfect sunbeam.'
    },
    {
      id: 'init-2',
      sender: 'Sarah (skater_pup)',
      photoUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400',
      timestamp: '4 hours ago',
      petName: 'Sunny Pup',
      accessoryName: 'Crown',
      message: 'Fresh trim, new confidence.'
    }
  ]);

  const [petMood, setPetMood] = useState('HAPPY');
  const [moodMessage, setMoodMessage] = useState('');

  // Handle Leveling Up
  useEffect(() => {
    const requiredXp = level * 100;
    if (xp >= requiredXp) {
      setXp(prev => prev - requiredXp);
      setLevel(prev => prev + 1);
    }
  }, [xp]);

  // Determine pet mood based on screen time
  useEffect(() => {
    if (screenTimeHours >= 5) {
      setPetMood('ANGRY');
      setMoodMessage(`High screen time detected: ${screenTimeHours} hours. Time for a pet break.`);
    } else if (screenTimeHours <= 1) {
      setPetMood('SAD');
      setMoodMessage("Your pet wants a fresh post today.");
    } else {
      setPetMood('HAPPY');
      setMoodMessage("Healthy screen time. Your pet is feeling lively.");
    }
  }, [screenTimeHours]);

  const addXp = (amount) => {
    setXp(prev => prev + amount);
  };

  const registerUser = (email, username) => {
    setUser({
      email,
      username,
      uid: 'firebase_mock_uid_' + Math.random().toString(36).substr(2, 9),
    });
    setCurrentScreen('DASHBOARD');
  };

  const logoutUser = () => {
    setUser(null);
    setCurrentScreen('WELCOME');
  };

  const sharePhoto = (photoUrl, textMessage) => {
    const newPost = {
      id: 'post-' + Date.now(),
      sender: user ? `${user.username} (You)` : 'You (Guest)',
      photoUrl: photoUrl || 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=400',
      timestamp: 'Just now',
      petName: petName,
      accessoryName: accessory.name,
      message: textMessage || 'Posting a fresh pet moment.'
    };

    setFeed(prev => [newPost, ...prev]);
    addXp(35);
  };

  return (
    <AppContext.Provider value={{
      currentScreen,
      setCurrentScreen,
      user,
      setUser,
      petType,
      setPetType,
      accessory,
      setAccessory,
      petName,
      setPetName,
      xp,
      level,
      addXp,
      screenTimeHours,
      setScreenTimeHours,
      petMood,
      moodMessage,
      feed,
      sharePhoto,
      registerUser,
      logoutUser,
    }}>
      {children}
    </AppContext.Provider>
  );
};
