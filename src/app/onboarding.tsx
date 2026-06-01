import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  Pressable, 
  Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import StatusBarMock from '@/components/StatusBarMock';
import PrimaryButton from '@/components/PrimaryButton';

const ONBOARDING_STEPS = [
  {
    title: 'Discover Untamed Beauty',
    description: 'Explore handpicked trails, crystal lakes, and hidden natural wonders of the world, curated by seyahat veterans.',
  },
  {
    title: 'Curate Your Adventure',
    description: 'Customize dates, choose upgrade packages, and tailor your personal guide experiences around your visual preferences.',
  },
  {
    title: 'Travel with Trust',
    description: 'Instant, secured bookings with verified traveler reviews and barcodes from our global nature-first community.',
  }
];

const ONBOARDING_IMAGES = [
  require('@/assets/images/onboarding-1.png'),
  require('@/assets/images/onboarding-2.png'),
  require('@/assets/images/onboarding-3.png'),
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    if (activeStep < ONBOARDING_STEPS.length - 1) {
      setActiveStep(activeStep + 1);
    } else {
      router.replace('/login');
    }
  };

  const handleSkip = () => {
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      {/* Immersive Background Image (Using our dynamic custom onboarding scenery) */}
      <Image 
        source={ONBOARDING_IMAGES[activeStep]} 
        style={styles.backgroundImage} 
        resizeMode="cover"
      />
      <View style={styles.gradientOverlay} />

      {/* Mock status bar over the image */}
      <View style={styles.statusBarWrapper}>
        <StatusBarMock light={true} />
      </View>

      {/* Top Header Logo */}
      <View style={styles.logoHeader}>
        <Text style={styles.logoText}>VoyaTrail</Text>
      </View>

      {/* Content Container (Slides up on mount) */}
      <View style={styles.contentCard}>
        {/* Step Title & description */}
        <Text style={styles.stepTitle}>{ONBOARDING_STEPS[activeStep].title}</Text>
        <Text style={styles.stepDescription}>{ONBOARDING_STEPS[activeStep].description}</Text>

        {/* Custom Pagination Indicator Dots */}
        <View style={styles.dotsRow}>
          {ONBOARDING_STEPS.map((_, index) => {
            const isActive = activeStep === index;
            return (
              <View 
                key={index} 
                style={[
                  styles.dot, 
                  isActive ? styles.dotActive : styles.dotInactive
                ]} 
              />
            );
          })}
        </View>

        {/* Footer Actions (Skip left, Next/Start right) */}
        <View style={styles.actionsRow}>
          {activeStep < ONBOARDING_STEPS.length - 1 ? (
            <>
              <Pressable onPress={handleSkip} style={styles.skipButton}>
                <Text style={styles.skipText}>Skip</Text>
              </Pressable>
              
              <View style={styles.nextButtonWrapper}>
                <PrimaryButton 
                  title="Next" 
                  onPress={handleNext} 
                />
              </View>
            </>
          ) : (
            <View style={styles.startButtonWrapper}>
              <PrimaryButton 
                title="Get Started" 
                onPress={handleNext} 
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    position: 'relative',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    ...Platform.select({
      web: {
        backgroundImage: 'linear-gradient(to top, rgba(22, 26, 29, 0.95) 0%, rgba(22, 26, 29, 0.5) 50%, rgba(0,0,0,0) 100%)',
      } as any,
      default: {
        backgroundColor: 'rgba(22, 26, 29, 0.55)',
      }
    }),
  },
  statusBarWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  logoHeader: {
    position: 'absolute',
    top: 60,
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1.5,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  contentCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.appBackground,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: Platform.OS === 'web' ? 32 : 42,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '850',
    color: COLORS.textBlack,
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  stepDescription: {
    fontSize: 14,
    color: COLORS.mutedText,
    lineHeight: 20,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 28,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotInactive: {
    width: 6,
    backgroundColor: 'rgba(22, 26, 29, 0.12)',
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.primaryCoral,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  skipText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.mutedText,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  nextButtonWrapper: {
    flex: 0.65,
  },
  startButtonWrapper: {
    width: '100%',
  },
});
