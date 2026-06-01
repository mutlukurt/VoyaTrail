import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Platform,
  Pressable
} from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import { DESTINATIONS } from '@/constants/mockData';
import { useFavorites } from '@/context/FavoritesContext';
import StatusBarMock from '@/components/StatusBarMock';
import DestinationCard from '@/components/DestinationCard';
import BottomNav from '@/components/BottomNav';
import { Bookmark, Heart } from 'lucide-react-native';

export default function SavedTripsScreen() {
  const router = useRouter();
  const { likedIds, isLiked, toggleLike } = useFavorites();

  // Filter destinations that are liked
  const savedDestinations = DESTINATIONS.filter((item) => likedIds.includes(item.id));

  const handleExploreMore = () => {
    router.replace('/explore');
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Trips</Text>
      </View>

      {savedDestinations.length > 0 ? (
        <FlatList
          data={savedDestinations}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <DestinationCard
                destination={item}
                isLiked={isLiked(item.id)}
                onToggleLike={toggleLike}
                width={342} // occupies full screen width with margins
                height={210}
              />
            </View>
          )}
        />
      ) : (
        /* Highly stylized illustrated empty state card */
        <View style={styles.emptyContainer}>
          <View style={styles.illustratedCard}>
            <View style={styles.iconCircle}>
              <Bookmark size={32} color={COLORS.primaryCoral} strokeWidth={2} />
            </View>
            <Text style={styles.illustratedTitle}>No saved trips yet</Text>
            <Text style={styles.illustratedSubtitle}>
              Tap the heart icon on any adventure to collect it in your curated bucket list.
            </Text>
            <Pressable 
              onPress={handleExploreMore}
              style={({ pressed }) => [
                styles.exploreButton,
                pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
              ]}
            >
              <Text style={styles.exploreButtonText}>Explore Adventures</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Spacing for floating navigation pill */}
      <View style={styles.bottomSpacer} />

      <BottomNav activeTab="saved" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  header: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '850',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120, // breathing room for bottom tab-bar
  },
  cardWrapper: {
    marginBottom: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  illustratedCard: {
    backgroundColor: COLORS.cardWhite,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.04,
    shadowRadius: 18,
    elevation: 3,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255, 111, 77, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  illustratedTitle: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  illustratedSubtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 10,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  exploreButton: {
    backgroundColor: COLORS.bottomNavBlack,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  bottomSpacer: {
    height: 10,
  },
});
