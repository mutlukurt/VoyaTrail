import React from 'react';
import { ScrollView, Text, Pressable, StyleSheet, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { CATEGORIES } from '@/constants/mockData';

interface CategoryChipsProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={styles.scrollView}
    >
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <Pressable
            key={category}
            onPress={() => onSelectCategory(category)}
            style={[
              styles.chip,
              isActive ? styles.activeChip : styles.inactiveChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                isActive ? styles.activeChipText : styles.inactiveChipText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    maxHeight: SPACING.chipsHeight + 10,
    marginVertical: 12,
  },
  container: {
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 12,
    // Add extra padding to right for scroll breathing room
    paddingRight: 40,
  },
  chip: {
    height: SPACING.chipsHeight,
    paddingHorizontal: 20,
    borderRadius: SPACING.chipsHeight / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  activeChip: {
    backgroundColor: COLORS.primaryCoral,
    borderColor: COLORS.primaryCoral,
    // Accent shadow
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  inactiveChip: {
    backgroundColor: COLORS.cardWhite,
    borderColor: COLORS.border,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  activeChipText: {
    color: '#FFFFFF',
  },
  inactiveChipText: {
    color: COLORS.mutedText,
  },
});

export default CategoryChips;
