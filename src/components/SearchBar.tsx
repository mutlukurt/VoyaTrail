import React from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { Search } from 'lucide-react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChangeText, 
  placeholder = "Where do you want to go?",
  onSubmitEditing
}) => {
  return (
    <View style={styles.container}>
      <Search size={20} color={COLORS.mutedText} style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.mutedText}
        underlineColorAndroid="transparent"
        onSubmitEditing={onSubmitEditing}
        returnKeyType="search"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardWhite,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 27, // Half of 54
    height: SPACING.searchBarHeight,
    paddingHorizontal: 20,
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    marginVertical: 12,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: COLORS.textBlack,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    outlineStyle: 'none' as any, // Remove web focus outline border
  },
});

export default SearchBar;
