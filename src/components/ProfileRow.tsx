import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import { ChevronRight } from 'lucide-react-native';

interface ProfileRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
}

export const ProfileRow: React.FC<ProfileRowProps> = ({
  icon,
  label,
  value,
  onPress,
  showChevron = true,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && onPress && { backgroundColor: 'rgba(22, 26, 29, 0.03)' },
      ]}
    >
      <View style={styles.leftSection}>
        {/* Rounded background wrapper for the icon */}
        <View style={styles.iconWrapper}>
          {icon}
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      
      <View style={styles.rightSection}>
        {value && <Text style={styles.value}>{value}</Text>}
        {showChevron && <ChevronRight size={18} color={COLORS.mutedText} />}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginVertical: 4,
    backgroundColor: COLORS.cardWhite,
    borderWidth: 1,
    borderColor: 'rgba(22, 26, 29, 0.03)',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.appBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '500',
    marginRight: 6,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});

export default ProfileRow;
