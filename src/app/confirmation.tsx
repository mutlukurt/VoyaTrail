import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { DESTINATIONS } from '@/constants/mockData';
import StatusBarMock from '@/components/StatusBarMock';
import PrimaryButton from '@/components/PrimaryButton';
import AppAlert from '@/components/AppAlert';
import { Check, CalendarDays, Users, Ticket, ArrowLeft } from 'lucide-react-native';

export default function ConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const destinationId = params.destinationId as string;
  const date = (params.date as string) || '09 Jun';
  const guestsCount = (params.guestsCount as string) || '2';
  const total = (params.total as string) || '720';

  const destination = DESTINATIONS.find(item => item.id === destinationId) || DESTINATIONS[1];

  // Custom Alert state
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const handleBackHome = () => {
    router.dismissAll();
    router.replace('/');
  };

  const handleViewTrip = () => {
    setAlertTitle("VoyaTrail Ticket");
    setAlertMessage(`Booking Code: VT-2048\nDestination: ${destination.title}\nDate: ${date}, 2026\nTravelers: ${guestsCount} Guests\n\nHave a fantastic journey with VoyaTrail!`);
    setAlertVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <View style={styles.content}>
        {/* Large success ticket card */}
        <View style={styles.successCard}>
          {/* Coral success check badge */}
          <View style={styles.badgeOuter}>
            <View style={styles.badgeInner}>
              <Check size={28} color="#FFFFFF" strokeWidth={3} />
            </View>
          </View>

          <Text style={styles.successText}>Your adventure is booked</Text>
          <Text style={styles.destinationTitle}>{destination.title}, {destination.country}</Text>

          {/* Booking code block */}
          <View style={styles.codeContainer}>
            <Text style={styles.codeLabel}>Booking Code</Text>
            <Text style={styles.codeValue}>VT-2048</Text>
          </View>

          <View style={styles.separator} />

          {/* Details Row list */}
          <View style={styles.detailItem}>
            <CalendarDays size={18} color={COLORS.mutedText} style={styles.detailIcon} />
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{date}, 2026</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Users size={18} color={COLORS.mutedText} style={styles.detailIcon} />
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailLabel}>Travelers</Text>
              <Text style={styles.detailValue}>{guestsCount} Guests</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Ticket size={18} color={COLORS.mutedText} style={styles.detailIcon} />
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailLabel}>Total Paid</Text>
              <Text style={styles.detailValueCoral}>${total}</Text>
            </View>
          </View>

          {/* Mock Barcode for ticket aesthetic */}
          <View style={styles.barcodeContainer}>
            <View style={styles.barcodeLineGroup}>
              {Array.from({ length: 28 }).map((_, i) => (
                <View 
                  key={i} 
                  style={[
                    styles.barcodeLine, 
                    { 
                      width: i % 3 === 0 ? 3 : i % 5 === 0 ? 5 : 1.5,
                      marginRight: i % 4 === 0 ? 3 : 2
                    }
                  ]} 
                />
              ))}
            </View>
            <Text style={styles.barcodeText}>VOYATRAIL DIGITAL TICKET</Text>
          </View>
        </View>

        {/* Buttons flow */}
        <View style={styles.buttonContainer}>
          <PrimaryButton 
            title="View Trip" 
            onPress={handleViewTrip} 
          />
          
          <Pressable 
            onPress={handleBackHome}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && { opacity: 0.7 }
            ]}
          >
            <Text style={styles.secondaryButtonText}>Back Home</Text>
          </Pressable>
        </View>
      </View>

      {/* Confined Floating Custom Alert Modal */}
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  successCard: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: COLORS.cardWhite,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 6,
    position: 'relative',
    marginTop: 20,
  },
  badgeOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255, 111, 77, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  badgeInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primaryCoral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryCoral,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    textAlign: 'center',
  },
  destinationTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textBlack,
    marginTop: 6,
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  codeContainer: {
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginBottom: 18,
  },
  codeLabel: {
    fontSize: 11,
    color: COLORS.mutedText,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  codeValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textBlack,
    marginTop: 2,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  separator: {
    height: 1.5,
    width: '100%',
    backgroundColor: COLORS.border,
    borderStyle: 'dashed' as any, // Elegant ticket dash line
    marginBottom: 18,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 6,
  },
  detailIcon: {
    marginRight: 14,
  },
  detailTextWrapper: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '650',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  detailValueCoral: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  barcodeContainer: {
    marginTop: 24,
    alignItems: 'center',
    width: '100%',
  },
  barcodeLineGroup: {
    flexDirection: 'row',
    height: 38,
    alignItems: 'stretch',
    opacity: 0.85,
  },
  barcodeLine: {
    backgroundColor: COLORS.textBlack,
  },
  barcodeText: {
    fontSize: 9,
    color: COLORS.mutedText,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 6,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 350,
    marginTop: 24,
    gap: 8,
  },
  secondaryButton: {
    height: SPACING.ctaButtonHeight,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.mutedText,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});
