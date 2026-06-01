import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import COLORS from '@/constants/colors';

interface AvatarStackProps {
  avatars: any[];
  extraCount?: string;
  size?: number;
}

export const AvatarStack: React.FC<AvatarStackProps> = ({
  avatars,
  extraCount = '4+',
  size = 32,
}) => {
  return (
    <View style={styles.container}>
      {avatars.map((source, index) => (
        <Image
          key={index}
          source={source}
          style={[
            styles.avatar,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              marginLeft: index === 0 ? 0 : -10,
              zIndex: 10 - index,
            },
          ]}
        />
      ))}
      {extraCount && (
        <View
          style={[
            styles.badge,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              marginLeft: -10,
              zIndex: 0,
            },
          ]}
        >
          <Text style={styles.badgeText}>{extraCount}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    borderWidth: 2,
    borderColor: COLORS.cardWhite,
  },
  badge: {
    backgroundColor: COLORS.primaryCoral,
    borderWidth: 2,
    borderColor: COLORS.cardWhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

export default AvatarStack;
