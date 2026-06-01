import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { Destination } from '@/constants/mockData';
import { Star, Heart } from 'lucide-react-native';
import FloatingIconButton from './FloatingIconButton';

interface DestinationCardProps {
  destination: Destination;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  width?: number;
  height?: number;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  isLiked,
  onToggleLike,
  width = 280,
  height = 360,
}) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/destination/${destination.id}`);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        { width, height },
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      {/* Background Image */}
      <Image source={destination.image} style={styles.image} resizeMode="cover" />

      {/* Dark overlay at bottom for text contrast */}
      <View style={styles.gradientOverlay} />

      {/* Floating Heart Button */}
      <View style={styles.heartWrapper}>
        <FloatingIconButton
          size={40}
          icon={
            <Heart
              size={18}
              color={isLiked ? COLORS.primaryCoral : COLORS.mutedText}
              fill={isLiked ? COLORS.primaryCoral : 'transparent'}
            />
          }
          onPress={() => onToggleLike(destination.id)}
        />
      </View>

      {/* Overlay Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {destination.title}, {destination.country}
        </Text>
        
        <View style={styles.ratingRow}>
          <Star size={14} color={COLORS.starYellow} fill={COLORS.starYellow} />
          <Text style={styles.ratingText}>
            {destination.rating} <Text style={styles.reviewsText}>({destination.reviewsCount})</Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: SPACING.cardRadius,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#EAEAEA',
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
    // Standard CSS vertical gradient mock using solid color bands is not needed as alpha overlays work,
    // but on web we can use a linear gradient background for ultimate contrast:
    ...Platform.select({
      web: {
        backgroundImage: 'linear-gradient(to top, rgba(22, 26, 29, 0.7) 0%, rgba(22, 26, 29, 0.2) 50%, rgba(0,0,0,0) 100%)',
      } as any,
      default: {
        // Native fallback
        backgroundColor: 'rgba(0, 0, 0, 0.18)',
      }
    }),
  },
  heartWrapper: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
  },
  detailsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 5,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  reviewsText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
  },
});

export default DestinationCard;
