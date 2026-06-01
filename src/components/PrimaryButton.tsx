import React from 'react';
import { Text, Pressable, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabledButton,
        pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: SPACING.ctaButtonHeight,
    backgroundColor: COLORS.primaryCoral,
    borderRadius: SPACING.ctaButtonHeight / 2,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
    width: '100%',
  },
  disabledButton: {
    backgroundColor: 'rgba(25, 29, 31, 0.2)',
    shadowOpacity: 0,
    elevation: 0,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});

export default PrimaryButton;
