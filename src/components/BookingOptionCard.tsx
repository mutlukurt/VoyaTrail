import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import { TourPackage } from '@/constants/mockData';
import { Check } from 'lucide-react-native';

interface BookingOptionCardProps {
  pkg: TourPackage;
  selected: boolean;
  onSelect: () => void;
}

export const BookingOptionCard: React.FC<BookingOptionCardProps> = ({
  pkg,
  selected,
  onSelect,
}) => {
  return (
    <Pressable
      onPress={onSelect}
      style={[
        styles.card,
        selected ? styles.selectedCard : styles.unselectedCard,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.leftHeader}>
          <Text style={styles.name}>{pkg.name}</Text>
          <Text style={styles.duration}>{pkg.duration}</Text>
        </View>
        
        {/* Right side Price */}
        <Text style={styles.price}>+${pkg.price}</Text>
      </View>
      
      <Text style={styles.description}>{pkg.description}</Text>
      
      {/* Selected Indicator Checkbox */}
      <View style={[
        styles.checkCircle,
        selected ? styles.selectedCheck : styles.unselectedCheck
      ]}>
        {selected && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    marginVertical: 6,
    position: 'relative',
    backgroundColor: COLORS.cardWhite,
  },
  selectedCard: {
    borderColor: COLORS.primaryCoral,
    backgroundColor: 'rgba(255, 111, 77, 0.03)',
  },
  unselectedCard: {
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
    paddingRight: 24, // breathing room for check indicator
  },
  leftHeader: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  duration: {
    fontSize: 12,
    color: COLORS.mutedText,
    fontWeight: '500',
    marginTop: 2,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  description: {
    fontSize: 13,
    color: COLORS.mutedText,
    lineHeight: 18,
    paddingRight: 24,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  checkCircle: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedCheck: {
    borderColor: COLORS.primaryCoral,
    backgroundColor: COLORS.primaryCoral,
  },
  unselectedCheck: {
    borderColor: COLORS.border,
    backgroundColor: 'transparent',
  },
});

export default BookingOptionCard;
