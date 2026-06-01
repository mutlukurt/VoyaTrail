import React from 'react';
import { View, StyleSheet, Pressable, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { Home, Search, Bookmark, User } from 'lucide-react-native';

interface BottomNavProps {
  activeTab: 'home' | 'explore' | 'saved' | 'profile';
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab }) => {
  const router = useRouter();

  const handlePress = (tab: 'home' | 'explore' | 'saved' | 'profile') => {
    if (tab === activeTab) return;
    
    if (tab === 'home') {
      router.replace('/');
    } else {
      router.replace(`/${tab}`);
    }
  };

  const renderIcon = (tab: 'home' | 'explore' | 'saved' | 'profile') => {
    const isActive = activeTab === tab;
    const iconSize = 22;
    const iconColor = '#FFFFFF';

    let IconComponent;
    switch (tab) {
      case 'home':
        IconComponent = Home;
        break;
      case 'explore':
        IconComponent = Search;
        break;
      case 'saved':
        IconComponent = Bookmark;
        break;
      case 'profile':
        IconComponent = User;
        break;
    }

    if (isActive) {
      return (
        <View style={styles.activeCircle}>
          <IconComponent size={iconSize} color={iconColor} strokeWidth={2.5} />
        </View>
      );
    }

    return (
      <Pressable 
        onPress={() => handlePress(tab)}
        style={({ pressed }) => [
          styles.inactiveButton,
          pressed && { opacity: 0.7 }
        ]}
      >
        <IconComponent size={iconSize} color={iconColor} strokeWidth={2} />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.navPill}>
        <View style={styles.tabItem}>{renderIcon('home')}</View>
        <View style={styles.tabItem}>{renderIcon('explore')}</View>
        <View style={styles.tabItem}>{renderIcon('saved')}</View>
        <View style={styles.tabItem}>{renderIcon('profile')}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'web' ? 24 : 32,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
    zIndex: 999,
  },
  navPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '90%',
    maxWidth: 350,
    height: SPACING.bottomNavHeight,
    backgroundColor: COLORS.bottomNavBlack,
    borderRadius: SPACING.bottomNavRadius,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
    paddingHorizontal: 8,
  },
  tabItem: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primaryCoral,
    justifyContent: 'center',
    alignItems: 'center',
    // Micro-shadow on active state
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  inactiveButton: {
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default BottomNav;
