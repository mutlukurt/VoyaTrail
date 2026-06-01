import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import COLORS from '@/constants/colors';

interface AppAlertProps {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export const AppAlert: React.FC<AppAlertProps> = ({ 
  visible, 
  title, 
  message, 
  onClose 
}) => {
  if (!visible) return null;

  return (
    <Pressable style={styles.backdrop} onPress={onClose}>
      <Pressable 
        style={styles.alertCard} 
        onPress={(e) => {
          // Prevent click from bubbling up to the backdrop and closing the modal
          e.stopPropagation();
        }}
      >
        {/* Decorative top circle with coral check/info indicator */}
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>!</Text>
        </View>
        
        {/* Title & Message */}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        
        {/* CTA "Close" Button in Coral */}
        <Pressable 
          onPress={onClose}
          style={({ pressed }) => [
            styles.button,
            pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] }
          ]}
        >
          <Text style={styles.buttonText}>Tamam</Text>
        </Pressable>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(22, 26, 29, 0.40)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99999, // Floating overlay on top of everything
  },
  alertCard: {
    width: '82%',
    maxWidth: 300,
    backgroundColor: COLORS.cardWhite,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    elevation: 8,
    ...Platform.select({
      web: {
        cursor: 'default',
      }
    })
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 111, 77, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 111, 77, 0.15)',
  },
  iconText: {
    color: COLORS.primaryCoral,
    fontSize: 22,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textBlack,
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  message: {
    fontSize: 13,
    color: COLORS.mutedText,
    lineHeight: 18,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  button: {
    backgroundColor: COLORS.primaryCoral,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 6,
    elevation: 2,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});

export default AppAlert;
