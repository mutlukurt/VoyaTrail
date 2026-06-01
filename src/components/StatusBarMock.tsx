import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import { Wifi, Battery, Signal } from 'lucide-react-native';

interface StatusBarMockProps {
  light?: boolean;
}

export const StatusBarMock: React.FC<StatusBarMockProps> = ({ light = false }) => {
  const color = light ? '#FFFFFF' : COLORS.textBlack;

  // On native, we can render the status bar space, but on Web, we render a solid simulated status bar.
  return (
    <View style={styles.statusBar}>
      {/* Time */}
      <Text style={[styles.timeText, { color }]}>09:41</Text>
      
      {/* Right-side Indicators */}
      <View style={styles.rightIndicators}>
        <Signal size={14} color={color} strokeWidth={2.5} style={styles.icon} />
        <Wifi size={14} color={color} strokeWidth={2.5} style={styles.icon} />
        <Battery size={20} color={color} strokeWidth={2} style={styles.battery} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statusBar: {
    height: Platform.OS === 'web' ? 40 : 50,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 28,
    paddingBottom: 6,
    backgroundColor: 'transparent',
    zIndex: 1000,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  rightIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  battery: {
    transform: [{ rotate: '0deg' }],
  },
});

export default StatusBarMock;
