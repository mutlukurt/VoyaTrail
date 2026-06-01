import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  Pressable, 
  Platform 
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { DESTINATIONS, TOUR_PACKAGES, TourPackage } from '@/constants/mockData';
import StatusBarMock from '@/components/StatusBarMock';
import FloatingIconButton from '@/components/FloatingIconButton';
import BookingOptionCard from '@/components/BookingOptionCard';
import PrimaryButton from '@/components/PrimaryButton';
import { ArrowLeft, Users, CalendarDays } from 'lucide-react-native';

const DATE_OPTIONS = [
  { label: 'Mon', day: '08', month: 'Jun' },
  { label: 'Tue', day: '09', month: 'Jun' },
  { label: 'Wed', day: '10', month: 'Jun' },
  { label: 'Thu', day: '11', month: 'Jun' },
  { label: 'Fri', day: '12', month: 'Jun' },
];

export default function BookingScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Find destination by id, default to velora-lake
  const destination = DESTINATIONS.find((item) => item.id === id) || DESTINATIONS[0];

  const [selectedDateIndex, setSelectedDateIndex] = useState(1); // Tue 09 Jun
  const [guests, setGuests] = useState(2);
  const [selectedPackageId, setSelectedPackageId] = useState('sunrise-walk');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const selectedPackage = TOUR_PACKAGES.find(p => p.id === selectedPackageId) || TOUR_PACKAGES[0];

  // Price calculations
  const baseCost = destination.price * guests;
  const packageUpgradeCost = selectedPackage.price * guests;
  const totalCost = baseCost + packageUpgradeCost;

  const handleConfirm = () => {
    const dateLabel = `${DATE_OPTIONS[selectedDateIndex].day} ${DATE_OPTIONS[selectedDateIndex].month}`;
    // Pass query params for premium ticket display on confirmation
    router.push({
      pathname: '/confirmation',
      params: {
        destinationId: destination.id,
        date: dateLabel,
        guestsCount: guests.toString(),
        total: totalCost.toString(),
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />
      
      {/* Header */}
      <View style={styles.header}>
        <FloatingIconButton
          size={44}
          icon={<ArrowLeft size={18} color={COLORS.textBlack} strokeWidth={2.5} />}
          onPress={handleBack}
        />
        <Text style={styles.headerTitle}>Book Tour</Text>
        <View style={styles.headerRightSpacer} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Destination Card Summary */}
        <View style={styles.summaryCard}>
          <Image source={destination.image} style={styles.summaryImage} />
          <View style={styles.summaryDetails}>
            <Text style={styles.summaryCategory}>{destination.category}</Text>
            <Text style={styles.summaryTitle}>{destination.title}</Text>
            <Text style={styles.summaryCountry}>{destination.country}</Text>
          </View>
        </View>

        {/* Date Selector Section */}
        <View style={styles.sectionHeader}>
          <CalendarDays size={18} color={COLORS.primaryCoral} style={styles.sectionIcon} />
          <Text style={styles.sectionTitle}>Select Date</Text>
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateList}
        >
          {DATE_OPTIONS.map((item, index) => {
            const isSelected = selectedDateIndex === index;
            return (
              <Pressable
                key={index}
                onPress={() => setSelectedDateIndex(index)}
                style={[
                  styles.dateCard,
                  isSelected ? styles.selectedDateCard : styles.unselectedDateCard
                ]}
              >
                <Text style={[styles.dateLabel, isSelected ? styles.selectedDateText : styles.unselectedDateText]}>
                  {item.label}
                </Text>
                <Text style={[styles.dateDay, isSelected ? styles.selectedDateText : styles.unselectedDateText]}>
                  {item.day}
                </Text>
                <Text style={[styles.dateMonth, isSelected ? styles.selectedDateTextMuted : styles.unselectedDateTextMuted]}>
                  {item.month}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Guest Selector Section */}
        <View style={styles.sectionHeader}>
          <Users size={18} color={COLORS.primaryCoral} style={styles.sectionIcon} />
          <Text style={styles.sectionTitle}>How many travelers?</Text>
        </View>

        <View style={styles.guestSelectorCard}>
          <View style={styles.guestTextWrapper}>
            <Text style={styles.guestTitle}>Guests</Text>
            <Text style={styles.guestSubtitle}>Age 12 or above</Text>
          </View>
          
          <View style={styles.counterContainer}>
            <Pressable
              onPress={() => setGuests(prev => Math.max(1, prev - 1))}
              style={styles.counterButton}
            >
              <Text style={styles.counterButtonText}>-</Text>
            </Pressable>
            <Text style={styles.counterValue}>{guests}</Text>
            <Pressable
              onPress={() => setGuests(prev => prev + 1)}
              style={styles.counterButton}
            >
              <Text style={styles.counterButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        {/* Upgrade Package Options */}
        <Text style={styles.packageTitle}>Choose Tour Upgrade</Text>
        <View style={styles.packagesContainer}>
          {TOUR_PACKAGES.map((pkg) => (
            <BookingOptionCard
              key={pkg.id}
              pkg={pkg}
              selected={selectedPackageId === pkg.id}
              onSelect={() => setSelectedPackageId(pkg.id)}
            />
          ))}
        </View>

        {/* Receipt Billing Summary */}
        <View style={styles.receiptCard}>
          <Text style={styles.receiptHeader}>Price Details</Text>
          
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Tour Base ({guests} guests)</Text>
            <Text style={styles.receiptValue}>${baseCost}</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>{selectedPackage.name} Upgrade</Text>
            <Text style={styles.receiptValue}>${packageUpgradeCost}</Text>
          </View>

          <View style={styles.receiptSeparator} />

          <View style={styles.receiptRowTotal}>
            <Text style={styles.receiptTotalLabel}>Total Price</Text>
            <Text style={styles.receiptTotalValue}>${totalCost}</Text>
          </View>
        </View>

        {/* CTA Button */}
        <View style={styles.ctaWrapper}>
          <PrimaryButton 
            title="Confirm Booking" 
            onPress={handleConfirm} 
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  headerRightSpacer: {
    width: 44, // Matches back button width
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardWhite,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginVertical: 12,
  },
  summaryImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  summaryDetails: {
    marginLeft: 14,
    justifyContent: 'center',
  },
  summaryCategory: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    marginTop: 2,
  },
  summaryCountry: {
    fontSize: 12,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  dateList: {
    gap: 12,
    paddingRight: 20,
  },
  dateCard: {
    width: 64,
    height: 94,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    marginRight: 10,
  },
  selectedDateCard: {
    backgroundColor: COLORS.primaryCoral,
    borderColor: COLORS.primaryCoral,
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  unselectedDateCard: {
    backgroundColor: COLORS.cardWhite,
    borderColor: COLORS.border,
  },
  dateLabel: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  dateDay: {
    fontSize: 20,
    fontWeight: '800',
    marginVertical: 2,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  dateMonth: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  selectedDateText: {
    color: '#FFFFFF',
  },
  unselectedDateText: {
    color: COLORS.textBlack,
  },
  selectedDateTextMuted: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  unselectedDateTextMuted: {
    color: COLORS.mutedText,
  },
  guestSelectorCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardWhite,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginVertical: 4,
  },
  guestTextWrapper: {
    flex: 1,
  },
  guestTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  guestSubtitle: {
    fontSize: 12,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.appBackground,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  counterButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textBlack,
  },
  counterValue: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginHorizontal: 16,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  packageTitle: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginTop: 24,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  packagesContainer: {
    marginVertical: 4,
  },
  receiptCard: {
    backgroundColor: COLORS.cardWhite,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 24,
    marginBottom: 16,
  },
  receiptHeader: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginBottom: 14,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  receiptLabel: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  receiptSeparator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  receiptRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptTotalLabel: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  receiptTotalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  ctaWrapper: {
    marginTop: 10,
    marginBottom: 20,
  },
});
