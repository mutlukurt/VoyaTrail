import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  FlatList, 
  Platform,
  Pressable
} from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { 
  MOCK_USER, 
  DESTINATIONS, 
  Destination 
} from '@/constants/mockData';
import { useFavorites } from '@/context/FavoritesContext';
import StatusBarMock from '@/components/StatusBarMock';
import SearchBar from '@/components/SearchBar';
import CategoryChips from '@/components/CategoryChips';
import DestinationCard from '@/components/DestinationCard';
import BottomNav from '@/components/BottomNav';
import FloatingIconButton from '@/components/FloatingIconButton';
import AppAlert from '@/components/AppAlert';
import { Bell } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { isLiked, toggleLike } = useFavorites();
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Adventures');

  // Custom Alert state
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  // Session Guard redirect on boot (redirects to Onboarding if not logged in)
  React.useEffect(() => {
    if (Platform.OS === 'web') {
      try {
        const loggedIn = localStorage.getItem('voyatrail_logged_in');
        if (loggedIn !== 'true') {
          router.replace('/onboarding');
        }
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  // Filter destinations by active category and search text
  const filteredDestinations = DESTINATIONS.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase()) ||
                          item.country.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearchSubmit = () => {
    if (searchText.trim()) {
      router.replace({
        pathname: '/explore',
        params: { search: searchText }
      });
    }
  };

  const handleNotificationPress = () => {
    setAlertTitle("Notifications");
    setAlertMessage("You have no new notifications at this time.");
    setAlertVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Simulated Time & Status Bar */}
      <StatusBarMock />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.userSection}>
            <Image source={MOCK_USER.avatar} style={styles.avatar} />
            <View style={styles.userTextContainer}>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userNameText}>{MOCK_USER.name}</Text>
            </View>
          </View>
          
          <FloatingIconButton
            size={48}
            icon={<Bell size={20} color={COLORS.textBlack} strokeWidth={2} />}
            onPress={handleNotificationPress}
          />
        </View>

        {/* Hero search bar prompt */}
        <View style={styles.searchWrapper}>
          <SearchBar 
            value={searchText} 
            onChangeText={(text) => setSearchText(text)} 
            onSubmitEditing={handleSearchSubmit}
          />
        </View>

        {/* Scrolling Category Chips */}
        <CategoryChips 
          activeCategory={activeCategory} 
          onSelectCategory={(category) => setActiveCategory(category)} 
        />

        {/* Main Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{activeCategory}</Text>
        </View>

        {/* Horizontal Adventures Carousel */}
        {filteredDestinations.length > 0 ? (
          <FlatList
            data={filteredDestinations}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={296} // width (280) + gap (16)
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContainer}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardWrapper}>
                <DestinationCard
                  destination={item}
                  isLiked={isLiked(item.id)}
                  onToggleLike={toggleLike}
                  width={280}
                  height={370}
                />
              </View>
            )}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No trips found in this category.</Text>
          </View>
        )}

        {/* Extra spacing at the bottom so the navigation pill doesn't block content */}
        <View style={styles.footerSpacing} />
      </ScrollView>

      {/* Confined Floating Custom Alert Modal */}
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />

      {/* Floating Bottom Black Pill Navigation */}
      <BottomNav activeTab="home" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  scrollContent: {
    paddingBottom: 110, // breathing room for floating tab-bar
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  userTextContainer: {
    marginLeft: 12,
  },
  welcomeText: {
    color: COLORS.mutedText,
    fontSize: 13,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  userNameText: {
    color: COLORS.textBlack,
    fontSize: 18,
    fontWeight: '750',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    marginTop: 1,
  },
  searchWrapper: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  carouselContainer: {
    paddingHorizontal: 20,
    paddingRight: 60, // Shows the next card "peeking"
    gap: 16,
  },
  cardWrapper: {
    marginRight: 16,
  },
  emptyState: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    backgroundColor: COLORS.cardWhite,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyStateText: {
    color: COLORS.mutedText,
    fontSize: 14,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  footerSpacing: {
    height: 30,
  },
});
