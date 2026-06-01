import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  Pressable, 
  Platform,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/constants/colors';
import SPACING from '@/constants/spacing';
import StatusBarMock from '@/components/StatusBarMock';
import PrimaryButton from '@/components/PrimaryButton';
import AppAlert from '@/components/AppAlert';
import { Compass, Eye, EyeOff, KeyRound, Mail, User, Check } from 'lucide-react-native';

export default function SignUpScreen() {
  const router = useRouter();

  // Interactive inputs
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);

  // Custom Alert dialogs
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const handleSignUp = () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setAlertTitle("Missing Fields");
      setAlertMessage("Please fill in all input fields (Name, Email, and Password) to create an account.");
      setAlertVisible(true);
      return;
    }

    if (!agreeTerms) {
      setAlertTitle("Terms Agreement");
      setAlertMessage("You must read and agree to VoyaTrail's Terms of Service and Privacy Policy to register.");
      setAlertVisible(true);
      return;
    }

    setLoading(true);

    // Simulate account registration dispatch
    setTimeout(() => {
      setLoading(false);
      if (Platform.OS === 'web') {
        try {
          localStorage.setItem('voyatrail_logged_in', 'true');
        } catch (e) {
          console.error(e);
        }
      }
      router.replace('/');
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Logo */}
        <View style={styles.header}>
          <View style={styles.logoWrapper}>
            <Compass size={38} color={COLORS.primaryCoral} strokeWidth={2.2} />
          </View>
          <Text style={styles.logoText}>VoyaTrail</Text>
          <Text style={styles.subtitle}>Start your adventure with VoyaTrail today. Discover pristine landscapes.</Text>
        </View>

        {/* Fields list */}
        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <View style={styles.inputWrapper}>
            <User size={18} color={COLORS.mutedText} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Maya Carter"
              placeholderTextColor={COLORS.mutedText}
              outlineStyle="none"
            />
          </View>

          <Text style={styles.inputLabel}>Email Address</Text>
          <View style={styles.inputWrapper}>
            <Mail size={18} color={COLORS.mutedText} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="maya.carter@voyatrail.com"
              placeholderTextColor={COLORS.mutedText}
              keyboardType="email-address"
              autoCapitalize="none"
              outlineStyle="none"
            />
          </View>

          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <KeyRound size={18} color={COLORS.mutedText} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={password}
              onChangeText={setPassword}
              placeholder="Min. 8 characters"
              placeholderTextColor={COLORS.mutedText}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              outlineStyle="none"
            />
            <Pressable 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <EyeOff size={18} color={COLORS.mutedText} />
              ) : (
                <Eye size={18} color={COLORS.mutedText} />
              )}
            </Pressable>
          </View>

          {/* Terms checkbox row */}
          <Pressable 
            onPress={() => setAgreeTerms(!agreeTerms)}
            style={styles.termsRow}
          >
            <View style={[
              styles.checkbox,
              agreeTerms ? styles.checkboxActive : styles.checkboxInactive
            ]}>
              {agreeTerms && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
            </View>
            <Text style={styles.termsText}>
              I agree to the <Text style={styles.termsLink}>Terms of Service</Text> & <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </Pressable>
        </View>

        {/* CTA Create Account */}
        <View style={styles.ctaWrapper}>
          <PrimaryButton 
            title="Create Account" 
            onPress={handleSignUp} 
            loading={loading}
          />
        </View>

        {/* Footer Login Redirect */}
        <View style={styles.footerRow}>
          <Text style={styles.footerLabel}>Already have an account?</Text>
          <Pressable onPress={() => router.push('/login')} style={styles.loginLink}>
            <Text style={styles.loginLinkText}>Sign In</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Confined Floating Custom Alert Modal */}
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  logoWrapper: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: COLORS.cardWhite,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 12,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textBlack,
    letterSpacing: 1,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 6,
    paddingHorizontal: 16,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  formGroup: {
    width: '100%',
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textBlack,
    marginBottom: 8,
    marginLeft: 4,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardWhite,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 14,
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
    position: 'relative',
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: COLORS.textBlack,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
    outlineStyle: 'none' as any,
  },
  eyeButton: {
    padding: 8,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 10,
    marginLeft: 4,
    paddingRight: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxInactive: {
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardWhite,
  },
  checkboxActive: {
    borderColor: COLORS.primaryCoral,
    backgroundColor: COLORS.primaryCoral,
  },
  termsText: {
    fontSize: 13,
    color: COLORS.mutedText,
    fontWeight: '550',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  termsLink: {
    color: COLORS.primaryCoral,
    fontWeight: '700',
  },
  ctaWrapper: {
    width: '100%',
    marginTop: 10,
    marginBottom: 20,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    gap: 6,
  },
  footerLabel: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  loginLink: {
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  loginLinkText: {
    fontSize: 14,
    fontWeight: '750',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});
