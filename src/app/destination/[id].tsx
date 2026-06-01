import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  Platform,
  Dimensions
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { DESTINATIONS } from '@/constants/mockData';
import { useFavorites } from '@/context/FavoritesContext';
import StatusBarMock from '@/components/StatusBarMock';
import FloatingIconButton from '@/components/FloatingIconButton';
import AvatarStack from '@/components/AvatarStack';
import MapPreview from '@/components/MapPreview';
import PrimaryButton from '@/components/PrimaryButton';
import { ArrowLeft, Star, Heart } from 'lucide-react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function DestinationDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isLiked, toggleLike } = useFavorites();

  // Find destination by id, default to aurora-pines if not found
  const destination = DESTINATIONS.find((item) => item.id === id) || DESTINATIONS[1];

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleBookTour = () => {
    router.push(`/booking/${destination.id}`);
  };

  const liked = isLiked(destination.id);

  return (
    <View style={styles.container}>
      {/* Background Hero Image */}
      <View style={styles.imageContainer}>
        <Image 
          source={destination.image} 
          style={styles.heroImage} 
          resizeMode="cover" 
        />
        {/* Dark linear gradient overlay to protect text contrast */}
        <View style={styles.imageOverlay} />
      </View>

      {/* Overlaid status bar and floating back button */}
      <View style={styles.topOverlayContainer}>
        <StatusBarMock light={true} />
        
        <View style={styles.navigationHeader}>
          <FloatingIconButton
            size={48}
            icon={<ArrowLeft size={20} color={COLORS.textBlack} strokeWidth={2.5} />}
            onPress={handleBack}
          />
        </View>
      </View>

      {/* Overlay Destination Details (Title, Rating, Avatars) inside the hero area */}
      <View style={styles.heroDetails}>
        <Text style={styles.heroTitle}>{destination.title}, {destination.country}</Text>
        
        <View style={styles.ratingAndSocialRow}>
          <View style={styles.ratingRow}>
            <Star size={16} color={COLORS.starYellow} fill={COLORS.starYellow} />
            <Text style={styles.ratingValueText}>
              {destination.rating} <Text style={styles.reviewsCountText}>({destination.reviewsCount})</Text>
            </Text>
          </View>
          
          <AvatarStack avatars={destination.travelers} size={28} />
        </View>
      </View>

      {/* Floating Heart Button on the right (perfectly aligned with the sheet edge) */}
      <View style={styles.heartWrapper}>
        <FloatingIconButton
          size={52}
          icon={
            <Heart 
              size={22} 
              color={liked ? COLORS.primaryCoral : COLORS.mutedText} 
              fill={liked ? COLORS.primaryCoral : 'transparent'} 
            />
          }
          onPress={() => toggleLike(destination.id)}
        />
      </View>

      {/* Sliding Bottom Content Sheet */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.bottomSheetScroll}
        contentContainerStyle={styles.bottomSheetContent}
      >
        {/* Mock Drag Handle */}
        <View style={styles.dragHandle} />

        {/* Description Row (Title left, Price right) */}
        <View style={styles.descriptionRow}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.priceValue}>${destination.price}</Text>
          </View>
        </View>

        {/* Description Text */}
        <Text style={styles.descriptionBody}>{destination.description}</Text>

        {/* Map Header */}
        <Text style={styles.mapTitle}>Map</Text>

        {/* Dynamic Mock Map Preview */}
        <MapPreview locationName={`${destination.title}, ${destination.country}`} />

        {/* CTA "Book a tour" Button */}
        <View style={styles.ctaWrapper}>
          <PrimaryButton 
            title="Book a tour" 
            onPress={handleBookTour} 
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // Deep contrast backdrop
  },
  imageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'web' ? 510 : SCREEN_HEIGHT * 0.58,
    zIndex: 1,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    ...Platform.select({
      web: {
        backgroundImage: 'linear-gradient(to top, rgba(22, 26, 29, 0.6) 0%, rgba(22, 26, 29, 0.2) 60%, rgba(0,0,0,0) 100%)',
      } as any,
      default: {
        backgroundColor: 'rgba(0, 0, 0, 0.22)',
      }
    }),
  },
  topOverlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    backgroundColor: 'transparent',
  },
  navigationHeader: {
    paddingHorizontal: 20,
    marginTop: 6,
  },
  heroDetails: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 240 : SCREEN_HEIGHT * 0.28,
    left: 20,
    right: 20,
    zIndex: 15,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    textShadowColor: 'rgba(22, 26, 29, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  ratingAndSocialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValueText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
    textShadowColor: 'rgba(22, 26, 29, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  reviewsCountText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '400',
  },
  heartWrapper: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 368 : SCREEN_HEIGHT * 0.428,
    right: 24,
    zIndex: 35, // Floats above the sheet
  },
  bottomSheetScroll: {
    flex: 1,
    marginTop: Platform.OS === 'web' ? 394 : SCREEN_HEIGHT * 0.458,
    zIndex: 25,
    backgroundColor: 'transparent',
  },
  bottomSheetContent: {
    backgroundColor: COLORS.cardWhite,
    borderTopLeftRadius: SPACING.bottomSheetRadius,
    borderTopRightRadius: SPACING.bottomSheetRadius,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
    minHeight: Platform.OS === 'web' ? 450 : SCREEN_HEIGHT * 0.55,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(22, 26, 29, 0.12)',
    alignSelf: 'center',
    marginVertical: 10,
  },
  descriptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 10,
    marginBottom: 12,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 12,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  priceValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  descriptionBody: {
    fontSize: 14,
    color: COLORS.mutedText,
    lineHeight: 20,
    fontWeight: '400',
    marginBottom: 20,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  ctaWrapper: {
    marginTop: 16,
    marginBottom: 10,
  },
});
