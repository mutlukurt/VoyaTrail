import React from 'react';
import { Pressable, StyleSheet, ViewStyle, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';

interface FloatingIconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  size?: number;
  backgroundColor?: string;
  style?: ViewStyle;
}

export const FloatingIconButton: React.FC<FloatingIconButtonProps> = ({
  icon,
  onPress,
  size = SPACING.floatingButtonSize,
  backgroundColor = COLORS.cardWhite,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
        pressed && { opacity: 0.85, transform: [{ scale: 0.96 }] },
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(22, 26, 29, 0.05)',
    // Premium soft shadow
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
});

export default FloatingIconButton;
