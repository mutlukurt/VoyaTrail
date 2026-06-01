import React from 'react';
import { View, StyleSheet, Platform, Dimensions } from 'react-native';
import COLORS from '@/constants/colors';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const isWeb = Platform.OS === 'web';

  if (isWeb) {
    return (
      <View style={styles.webContainer}>
        <View style={styles.phoneChassis}>
          {/* Top Speaker Notch mock */}
          <View style={styles.notch} />
          
          {/* Inner Content */}
          <View style={styles.phoneScreen}>
            {children}
          </View>
          
          {/* Home indicator bar at the bottom */}
          <View style={styles.homeIndicatorContainer}>
            <View style={styles.homeIndicator} />
          </View>
        </View>
      </View>
    );
  }

  // Native mobile full-screen layout
  return (
    <View style={styles.nativeContainer}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    width: '100%',
    height: '100vh' as any,
    backgroundColor: COLORS.webBackdrop,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    overflow: 'hidden',
  },
  phoneChassis: {
    width: 390,
    height: 844,
    backgroundColor: COLORS.appBackground,
    borderRadius: 44,
    borderWidth: 10,
    borderColor: '#191D1F',
    overflow: 'hidden',
    position: 'relative',
    // Premium drop shadow
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.18,
    shadowRadius: 36,
    elevation: 20,
  },
  phoneScreen: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  notch: {
    position: 'absolute',
    top: 0,
    left: '50%',
    width: 140,
    height: 24,
    backgroundColor: '#191D1F',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    transform: [{ translateX: -70 }],
    zIndex: 99999,
  },
  homeIndicatorContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    zIndex: 9999,
  },
  homeIndicator: {
    width: 120,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(25, 29, 31, 0.50)',
  },
  nativeContainer: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
});

export default PhoneFrame;
