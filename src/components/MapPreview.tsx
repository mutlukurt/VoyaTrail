import React from 'react';
import { View, Image, StyleSheet, Text, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import { MapPin } from 'lucide-react-native';

interface MapPreviewProps {
  locationName: string;
}

export const MapPreview: React.FC<MapPreviewProps> = ({ locationName }) => {
  return (
    <View style={styles.container}>
      {/* Abstract Map Background */}
      <Image
        source={require('@/assets/images/map-preview.png')}
        style={styles.mapImage}
        resizeMode="cover"
      />
      
      {/* Transparent overlay for micro styling */}
      <View style={styles.overlay} />

      {/* Mock Map Marker Floating Pin */}
      <View style={styles.pinContainer}>
        <View style={styles.pulseCircle} />
        <View style={styles.pinCircle}>
          <MapPin size={16} color="#FFFFFF" fill={COLORS.primaryCoral} />
        </View>
        <View style={styles.locationLabel}>
          <Text style={styles.labelText}>{locationName}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 180,
    width: '100%',
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    marginVertical: 12,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(25, 29, 31, 0.02)',
  },
  pinContainer: {
    position: 'absolute',
    top: '40%',
    left: '42%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseCircle: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 111, 77, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255, 111, 77, 0.40)',
  },
  pinCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryCoral,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  locationLabel: {
    position: 'absolute',
    top: -34,
    backgroundColor: '#191D1F',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  labelText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});

export default MapPreview;
