import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  Platform,
  Pressable,
  Modal
} from 'react-native';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import { MOCK_USER } from '@/constants/mockData';
import StatusBarMock from '@/components/StatusBarMock';
import ProfileRow from '@/components/ProfileRow';
import BottomNav from '@/components/BottomNav';
import FloatingIconButton from '@/components/FloatingIconButton';
import AppAlert from '@/components/AppAlert';
import { 
  CreditCard, 
  Bell, 
  Globe2, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Compass,
  X,
  Check
} from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();

  // Functional Interactive States
  const [notifications, setNotifications] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('Apple Pay');
  const [language, setLanguage] = useState('EN / CAD');
  
  // Custom Alert state
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Selection Modals
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  // Toggle Preference Chips
  const [preferences, setPreferences] = useState<string[]>(MOCK_USER.preferences);

  const handleTogglePreference = (preference: string) => {
    setPreferences((prev) => 
      prev.includes(preference) 
        ? prev.filter(p => p !== preference) 
        : [...prev, preference]
    );
  };

  const handleLogout = () => {
    setAlertTitle("Log Out");
    setAlertMessage("All local travel session data has been successfully reset (Frontend Only).");
    setIsLoggingOut(true);
    setAlertVisible(true);
  };

  const handleAlertClose = () => {
    setAlertVisible(false);
    if (isLoggingOut) {
      if (Platform.OS === 'web') {
        try {
          localStorage.setItem('voyatrail_logged_in', 'false');
        } catch (e) {
          // safe fallback
        }
      }
      setIsLoggingOut(false);
      router.replace('/login');
    }
  };

  // Custom iOS-style Switch Toggle
  const CustomSwitch = () => {
    return (
      <Pressable 
        onPress={() => setNotifications(!notifications)}
        style={[
          styles.switchTrack,
          notifications ? styles.switchTrackActive : styles.switchTrackInactive
        ]}
      >
        <View style={[
          styles.switchThumb,
          notifications ? styles.switchThumbActive : styles.switchThumbInactive
        ]} />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.headerTitle}>My Profile</Text>

        {/* User Card info */}
        <View style={styles.userCard}>
          <Image source={MOCK_USER.avatar} style={styles.avatar} />
          <Text style={styles.userName}>{MOCK_USER.name}</Text>
          <Text style={styles.userEmail}>{MOCK_USER.email}</Text>
          
          <View style={styles.badge}>
            <Compass size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
            <Text style={styles.badgeText}>{MOCK_USER.membership}</Text>
          </View>
        </View>

        {/* Travel Preferences (Tapping toggles chips active/inactive!) */}
        <Text style={styles.sectionTitle}>Travel Preferences</Text>
        <View style={styles.preferencesContainer}>
          {['Nature Adventures', 'Mountain Escapes', 'Lake Treks', 'Desert Safaris', 'Cultural Tours'].map((preference) => {
            const isSelected = preferences.includes(preference);
            return (
              <Pressable
                key={preference}
                onPress={() => handleTogglePreference(preference)}
                style={[
                  styles.preferenceChip,
                  isSelected ? styles.preferenceChipActive : styles.preferenceChipInactive
                ]}
              >
                <Text style={[
                  styles.preferenceChipText,
                  isSelected ? styles.preferenceChipActiveText : styles.preferenceChipInactiveText
                ]}>
                  {preference}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Account settings */}
        <Text style={styles.sectionTitle}>Account Settings</Text>
        <View style={styles.settingsGroup}>
          <ProfileRow
            icon={<CreditCard size={18} color={COLORS.primaryCoral} />}
            label="Payment Methods"
            value={paymentMethod}
            onPress={() => setShowPaymentModal(true)}
          />
          
          {/* Custom row with active Toggle switch instead of chevron arrow */}
          <View style={styles.customRow}>
            <View style={styles.rowLeft}>
              <View style={styles.iconWrapper}>
                <Bell size={18} color={COLORS.primaryCoral} />
              </View>
              <Text style={styles.rowLabel}>Push Notifications</Text>
            </View>
            <CustomSwitch />
          </View>

          <ProfileRow
            icon={<Globe2 size={18} color={COLORS.primaryCoral} />}
            label="Language & Country"
            value={language}
            onPress={() => setShowLanguageModal(true)}
          />
        </View>

        {/* Static support settings */}
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.settingsGroup}>
          <ProfileRow
            icon={<HelpCircle size={18} color={COLORS.mutedText} />}
            label="Help Center"
            onPress={() => {
              setAlertTitle("Help Center");
              setAlertMessage("Establishing connection to the VoyaTrail online guides database...");
              setAlertVisible(true);
            }}
          />
          <ProfileRow
            icon={<Settings size={18} color={COLORS.mutedText} />}
            label="App Preferences"
            onPress={() => {
              setAlertTitle("App Preferences");
              setAlertMessage("VoyaTrail Mobile Concept\nVersion: v1.0.4\nDesign Family: Cream/Coral/Black");
              setAlertVisible(true);
            }}
          />
        </View>

        {/* Logout */}
        <Pressable 
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && { backgroundColor: 'rgba(233, 94, 65, 0.05)', opacity: 0.85 }
          ]}
        >
          <LogOut size={18} color={COLORS.primaryCoralDark} style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Log Out Account</Text>
        </Pressable>

        <View style={styles.footerSpacing} />
      </ScrollView>

      {/* Payment methods selector sheet (confined inside phone mockup) */}
      {showPaymentModal && (
        <Pressable style={styles.modalBackdrop} onPress={() => setShowPaymentModal(false)}>
          <Pressable 
            style={styles.selectorSheet}
            onPress={(e) => {
              // Prevent click inside the sheet from closing it
              e.stopPropagation();
            }}
          >
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Payment Methods</Text>
              <FloatingIconButton
                size={34}
                icon={<X size={14} color={COLORS.textBlack} />}
                onPress={() => setShowPaymentModal(false)}
              />
            </View>
            
            {['Apple Pay', 'Credit Card (**** 4242)', 'Google Pay'].map((method) => {
              const isSelected = paymentMethod === method;
              return (
                <Pressable
                  key={method}
                  onPress={() => {
                    setPaymentMethod(method);
                    setShowPaymentModal(false);
                  }}
                  style={[styles.optionRow, isSelected && styles.optionActiveRow]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionActiveText]}>{method}</Text>
                  {isSelected && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      )}

      {/* Language / Region selector sheet (confined inside phone mockup) */}
      {showLanguageModal && (
        <Pressable style={styles.modalBackdrop} onPress={() => setShowLanguageModal(false)}>
          <Pressable 
            style={styles.selectorSheet}
            onPress={(e) => {
              // Prevent click inside the sheet from closing it
              e.stopPropagation();
            }}
          >
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Language & Region</Text>
              <FloatingIconButton
                size={34}
                icon={<X size={14} color={COLORS.textBlack} />}
                onPress={() => setShowLanguageModal(false)}
              />
            </View>
            
            {[
              { code: 'EN / CAD', label: 'English (Canada) - CAD' },
              { code: 'TR / TRY', label: 'Türkçe (Türkiye) - TRY' },
              { code: 'DE / EUR', label: 'Deutsch (Deutschland) - EUR' }
            ].map((item) => {
              const isSelected = language === item.code;
              return (
                <Pressable
                  key={item.code}
                  onPress={() => {
                    setLanguage(item.code);
                    setShowLanguageModal(false);
                  }}
                  style={[styles.optionRow, isSelected && styles.optionActiveRow]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionActiveText]}>{item.label}</Text>
                  {isSelected && <Check size={16} color={COLORS.primaryCoral} strokeWidth={3} />}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      )}

      {/* Confined Floating Custom Alert Modal */}
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={handleAlertClose}
      />

      <BottomNav activeTab="profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 120, // breathing room for bottom tab-bar
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '850',
    color: COLORS.textBlack,
    marginBottom: 20,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  userCard: {
    backgroundColor: COLORS.cardWhite,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.03,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: COLORS.appBackground,
    marginBottom: 12,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  userEmail: {
    fontSize: 13,
    color: COLORS.mutedText,
    fontWeight: '500',
    marginTop: 2,
    marginBottom: 12,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryCoral,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    shadowColor: COLORS.primaryCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '750',
    color: COLORS.textBlack,
    marginTop: 14,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  preferencesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  preferenceChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1.2,
    transitionDuration: '0.2s',
  },
  preferenceChipInactive: {
    backgroundColor: COLORS.cardWhite,
    borderColor: COLORS.border,
  },
  preferenceChipActive: {
    backgroundColor: COLORS.bottomNavBlack,
    borderColor: COLORS.bottomNavBlack,
    shadowColor: COLORS.bottomNavBlack,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  preferenceChipText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  preferenceChipInactiveText: {
    color: COLORS.mutedText,
  },
  preferenceChipActiveText: {
    color: '#FFFFFF',
  },
  settingsGroup: {
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(233, 94, 65, 0.25)',
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 18,
    marginBottom: 10,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryCoralDark,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  footerSpacing: {
    height: 20,
  },
  /* Push Notifications Toggle switch layout */
  customRow: {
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
  rowLeft: {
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
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    paddingHorizontal: 2,
    justifyContent: 'center',
  },
  switchTrackInactive: {
    backgroundColor: 'rgba(22, 26, 29, 0.12)',
  },
  switchTrackActive: {
    backgroundColor: COLORS.primaryCoral,
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  switchThumbInactive: {
    alignSelf: 'flex-start',
  },
  switchThumbActive: {
    alignSelf: 'flex-end',
  },
  /* Selector Sheets (Apple pay, country selects) */
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(22, 26, 29, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  selectorSheet: {
    width: '85%',
    maxWidth: 320,
    backgroundColor: COLORS.cardWhite,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 4,
    backgroundColor: COLORS.appBackground,
  },
  optionActiveRow: {
    backgroundColor: 'rgba(255, 111, 77, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 111, 77, 0.15)',
  },
  optionText: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  optionActiveText: {
    color: COLORS.primaryCoral,
    fontWeight: '700',
  },
});
