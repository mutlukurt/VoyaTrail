import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Platform,
  Pressable,
  Modal,
  ScrollView
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { DESTINATIONS, Destination } from '@/constants/mockData';
import { useFavorites } from '@/context/FavoritesContext';
import StatusBarMock from '@/components/StatusBarMock';
import SearchBar from '@/components/SearchBar';
import CategoryChips from '@/components/CategoryChips';
import DestinationCard from '@/components/DestinationCard';
import BottomNav from '@/components/BottomNav';
import FloatingIconButton from '@/components/FloatingIconButton';
import PrimaryButton from '@/components/PrimaryButton';
import { SlidersHorizontal, Star, X, Check } from 'lucide-react-native';

type SortOption = 'none' | 'priceAsc' | 'priceDesc' | 'ratingDesc';

export default function ExploreScreen() {
  const router = useRouter();
  const { isLiked, toggleLike } = useFavorites();
  const params = useLocalSearchParams();

  // Search input state
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Adventures');

  // Filter & Sort state
  const [showFilters, setShowFilters] = useState(false);
  const [tempSortBy, setTempSortBy] = useState<SortOption>('none');
  const [sortBy, setSortBy] = useState<SortOption>('none');
  const [tempMinRating, setTempMinRating] = useState<number>(0);
  const [minRating, setMinRating] = useState<number>(0);

  // Sync incoming search params from Home Screen
  useEffect(() => {
    if (params.search) {
      setSearchText(params.search as string);
      // Clean query parameter on path so it doesn't get stuck on tab shifts
      router.setParams({ search: '' });
    }
  }, [params.search]);

  // Apply filters action
  const handleApplyFilters = () => {
    setSortBy(tempSortBy);
    setMinRating(tempMinRating);
    setShowFilters(false);
  };

  // Reset filters action
  const handleResetFilters = () => {
    setTempSortBy('none');
    setTempMinRating(0);
    setSortBy('none');
    setMinRating(0);
    setShowFilters(false);
  };

  // Process filters and sorts dynamically
  const getProcessedDestinations = () => {
    let list = [...DESTINATIONS];

    // 1. Filter by category
    list = list.filter((item) => item.category === activeCategory);

    // 2. Filter by search text
    if (searchText.trim()) {
      const query = searchText.toLowerCase();
      list = list.filter((item) => 
        item.title.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query)
      );
    }

    // 3. Filter by rating
    if (minRating > 0) {
      list = list.filter((item) => item.rating >= minRating);
    }

    // 4. Sort
    if (sortBy === 'priceAsc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'ratingDesc') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  };

  const processedList = getProcessedDestinations();
  const activeFiltersCount = (sortBy !== 'none' ? 1 : 0) + (minRating > 0 ? 1 : 0);

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      {/* Search Input and Filter Trigger Button */}
      <View style={styles.searchRow}>
        <View style={styles.searchBarWrapper}>
          <SearchBar 
            value={searchText} 
            onChangeText={(text) => setSearchText(text)} 
            placeholder="Where do you want to go?"
          />
        </View>
        
        <View style={styles.filterButtonWrapper}>
          <Pressable
            onPress={() => {
              setTempSortBy(sortBy);
              setTempMinRating(minRating);
              setShowFilters(true);
            }}
            style={({ pressed }) => [
              styles.filterButton,
              activeFiltersCount > 0 ? styles.filterActiveButton : styles.filterInactiveButton,
              pressed && { opacity: 0.85, transform: [{ scale: 0.96 }] }
            ]}
          >
            <SlidersHorizontal 
              size={20} 
              color={activeFiltersCount > 0 ? '#FFFFFF' : COLORS.textBlack} 
              strokeWidth={2.2} 
            />
            {activeFiltersCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      {/* Scrolling Categories Chip Selector */}
      <CategoryChips 
        activeCategory={activeCategory} 
        onSelectCategory={(cat) => setActiveCategory(cat)} 
      />

      {/* Catalog Grid View */}
      {processedList.length > 0 ? (
        <FlatList
          data={processedList}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
          columnWrapperStyle={styles.gridColumnWrapper}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <DestinationCard
                destination={item}
                isLiked={isLiked(item.id)}
                onToggleLike={toggleLike}
                width={160}
                height={210}
              />
            </View>
          )}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            No adventures found matching your active criteria. Try adjusting your filters or search query!
          </Text>
        </View>
      )}

      {/* Filter and Sorting Modal overlay (confined within phone mockup) */}
      {showFilters && (
        <Pressable style={styles.modalBackdrop} onPress={() => setShowFilters(false)}>
          <Pressable 
            style={styles.filterModalContent}
            onPress={(e) => {
              // Prevent clicking inside the filter sheet from closing it
              e.stopPropagation();
            }}
          >
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters & Sort</Text>
              <FloatingIconButton
                size={38}
                icon={<X size={16} color={COLORS.textBlack} strokeWidth={2.5} />}
                onPress={() => setShowFilters(false)}
              />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
              {/* Price & Rating Sorting Options */}
              <Text style={styles.filterSectionTitle}>Sort By</Text>
              
              <Pressable 
                onPress={() => setTempSortBy('none')}
                style={[styles.sortRow, tempSortBy === 'none' && styles.sortActiveRow]}
              >
                <Text style={[styles.sortLabel, tempSortBy === 'none' && styles.sortActiveLabel]}>Default (Featured)</Text>
                {tempSortBy === 'none' && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
              </Pressable>

              <Pressable 
                onPress={() => setTempSortBy('priceAsc')}
                style={[styles.sortRow, tempSortBy === 'priceAsc' && styles.sortActiveRow]}
              >
                <Text style={[styles.sortLabel, tempSortBy === 'priceAsc' && styles.sortActiveLabel]}>Price: Low to High</Text>
                {tempSortBy === 'priceAsc' && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
              </Pressable>

              <Pressable 
                onPress={() => setTempSortBy('priceDesc')}
                style={[styles.sortRow, tempSortBy === 'priceDesc' && styles.sortActiveRow]}
              >
                <Text style={[styles.sortLabel, tempSortBy === 'priceDesc' && styles.sortActiveLabel]}>Price: High to Low</Text>
                {tempSortBy === 'priceDesc' && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
              </Pressable>

              <Pressable 
                onPress={() => setTempSortBy('ratingDesc')}
                style={[styles.sortRow, tempSortBy === 'ratingDesc' && styles.sortActiveRow]}
              >
                <Text style={[styles.sortLabel, tempSortBy === 'ratingDesc' && styles.sortActiveLabel]}>Rating: Highest First</Text>
                {tempSortBy === 'ratingDesc' && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
              </Pressable>

              <View style={styles.sectionSeparator} />

              {/* Star Rating threshold triggers */}
              <Text style={styles.filterSectionTitle}>Minimum Rating</Text>
              <View style={styles.ratingChipsRow}>
                <Pressable
                  onPress={() => setTempMinRating(0)}
                  style={[styles.ratingChip, tempMinRating === 0 ? styles.ratingActiveChip : styles.ratingInactiveChip]}
                >
                  <Text style={[styles.ratingChipText, tempMinRating === 0 && styles.ratingActiveChipText]}>All</Text>
                </Pressable>
                
                <Pressable
                  onPress={() => setTempMinRating(4.7)}
                  style={[styles.ratingChip, tempMinRating === 4.7 ? styles.ratingActiveChip : styles.ratingInactiveChip]}
                >
                  <Star size={12} color={tempMinRating === 4.7 ? '#FFFFFF' : COLORS.starYellow} fill={COLORS.starYellow} style={{ marginRight: 4 }} />
                  <Text style={[styles.ratingChipText, tempMinRating === 4.7 && styles.ratingActiveChipText]}>4.7+ Stars</Text>
                </Pressable>

                <Pressable
                  onPress={() => setTempMinRating(4.8)}
                  style={[styles.ratingChip, tempMinRating === 4.8 ? styles.ratingActiveChip : styles.ratingInactiveChip]}
                >
                  <Star size={12} color={tempMinRating === 4.8 ? '#FFFFFF' : COLORS.starYellow} fill={COLORS.starYellow} style={{ marginRight: 4 }} />
                  <Text style={[styles.ratingChipText, tempMinRating === 4.8 && styles.ratingActiveChipText]}>4.8+ Stars</Text>
                </Pressable>
              </View>

            </ScrollView>

            {/* Modal Bottom Actions */}
            <View style={styles.modalActions}>
              <Pressable onPress={handleResetFilters} style={styles.resetButton}>
                <Text style={styles.resetButtonText}>Reset All</Text>
              </Pressable>
              
              <View style={styles.applyButtonWrapper}>
                <PrimaryButton 
                  title="Apply Filters" 
                  onPress={handleApplyFilters} 
                />
              </View>
            </View>
          </Pressable>
        </Pressable>
      )}

      {/* Spacing for floating navigation pill */}
      <View style={styles.bottomSpacer} />

      <BottomNav activeTab="explore" />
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
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '850',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 4,
    gap: 12,
  },
  searchBarWrapper: {
    flex: 1,
  },
  filterButtonWrapper: {
    height: SPACING.searchBarHeight,
    justifyContent: 'center',
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    position: 'relative',
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
  },
  filterInactiveButton: {
    backgroundColor: COLORS.cardWhite,
    borderColor: COLORS.border,
  },
  filterActiveButton: {
    backgroundColor: COLORS.bottomNavBlack,
    borderColor: COLORS.bottomNavBlack,
    shadowColor: COLORS.bottomNavBlack,
    shadowOpacity: 0.25,
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.primaryCoral,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.cardWhite,
  },
  filterBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  gridContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 120, // breathing room for bottom tab-bar
  },
  gridColumnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardContainer: {
    flex: 0.47,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 100,
  },
  emptyStateText: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  bottomSpacer: {
    height: 10,
  },
  /* Modal Overlay Styles */
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(22, 26, 29, 0.40)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 9999,
    ...Platform.select({
      web: {
        cursor: 'default',
      }
    })
  },
  filterModalContent: {
    width: '100%',
    maxWidth: 390, // Locks frame size on web chassis
    backgroundColor: COLORS.cardWhite,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: Platform.OS === 'web' ? 24 : 34,
    maxHeight: '80%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  modalScroll: {
    flexGrow: 0,
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 15,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 4,
    backgroundColor: COLORS.appBackground,
  },
  sortActiveRow: {
    backgroundColor: 'rgba(255, 111, 77, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 111, 77, 0.15)',
  },
  sortLabel: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  sortActiveLabel: {
    color: COLORS.primaryCoral,
    fontWeight: '700',
  },
  sectionSeparator: {
    height: 1.5,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  ratingChipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 4,
  },
  ratingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  ratingInactiveChip: {
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardWhite,
  },
  ratingActiveChip: {
    borderColor: COLORS.primaryCoral,
    backgroundColor: COLORS.primaryCoral,
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 6,
    elevation: 3,
  },
  ratingChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.mutedText,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  ratingActiveChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  modalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16,
    marginTop: 8,
  },
  resetButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  resetButtonText: {
    color: COLORS.mutedText,
    fontSize: 15,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  applyButtonWrapper: {
    flex: 0.7,
  },
});
