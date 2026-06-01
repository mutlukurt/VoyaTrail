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
import { Compass, Eye, EyeOff, KeyRound, Mail } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';

export default function LoginScreen() {
  const router = useRouter();
  
  // Interactive inputs (prefilled with mock Maya account)
  const [email, setEmail] = useState('maya.carter@voyatrail.com');
  const [password, setPassword] = useState('explorer2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Custom Alert dialogs
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const handleSignIn = () => {
    if (!email.trim() || !password.trim()) {
      setAlertTitle("Missing Fields");
      setAlertMessage("Please fill in both your email address and password to sign in.");
      setAlertVisible(true);
      return;
    }

    setLoading(true);
    
    // Simulate minor network dispatch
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
    }, 900);
  };

  const handleSocialSignIn = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (Platform.OS === 'web') {
        localStorage.setItem('voyatrail_logged_in', 'true');
      }
      router.replace('/');
    }, 800);
  };

  const handleForgotPassword = () => {
    setAlertTitle("Reset Password");
    setAlertMessage(`A security reset link has been dispatched to: ${email || 'your email'}. Please check your inbox!`);
    setAlertVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBarMock />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Logo and Greeting Header */}
        <View style={styles.header}>
          <View style={styles.logoWrapper}>
            <Compass size={38} color={COLORS.primaryCoral} strokeWidth={2.2} />
          </View>
          <Text style={styles.logoText}>VoyaTrail</Text>
          <Text style={styles.subtitle}>Welcome back, explorer. Sign in to collect your seyahat memories.</Text>
        </View>

        {/* Credentials Form Box */}
        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <View style={styles.inputWrapper}>
            <Mail size={18} color={COLORS.mutedText} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor={COLORS.mutedText}
              keyboardType="email-address"
              autoCapitalize="none"
              outlineStyle="none" // Remove web input outline
            />
          </View>

          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <KeyRound size={18} color={COLORS.mutedText} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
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

          {/* Forgot Password */}
          <Pressable onPress={handleForgotPassword} style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </Pressable>
        </View>

        {/* Primary CTA Sign In button */}
        <View style={styles.ctaWrapper}>
          <PrimaryButton 
            title="Sign In" 
            onPress={handleSignIn} 
            loading={loading}
          />
        </View>

        {/* Social auth divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Buttons Flow */}
        <View style={styles.socialRow}>
          <Pressable 
            onPress={() => handleSocialSignIn('Apple')}
            style={({ pressed }) => [
              styles.socialButton,
              pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
            ]}
          >
            {/* Apple brand icon from Simple Icons */}
            <Svg width={18} height={18} viewBox="0 0 24 24" fill={COLORS.textBlack}>
              <Path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.51 12.09 1.01 1.454 2.208 3.083 3.783 3.024 1.52-.06 2.09-.983 3.93-.983 1.83 0 2.351.983 3.937.948 1.62-.027 2.673-1.477 3.668-2.93 1.147-1.681 1.616-3.308 1.64-3.398-.035-.015-3.15-1.205-3.181-4.785-.027-2.986 2.443-4.421 2.559-4.492-1.396-2.046-3.553-2.274-4.316-2.33-1.88-.153-3.662 1.154-4.61 1.154zm.765-2.617c.803-.974 1.34-2.334 1.19-3.69-.15-.054-1.127.086-1.834.914-.803.938-1.29 2.31-1.14 3.633.15.053 1.107-.08 1.784-.857z" />
            </Svg>
            <Text style={styles.socialButtonText}>Apple</Text>
          </Pressable>

          <Pressable 
            onPress={() => handleSocialSignIn('Google')}
            style={({ pressed }) => [
              styles.socialButton,
              pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
            ]}
          >
            {/* Google brand icon from Simple Icons */}
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <Path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <Path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <Path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </Svg>
            <Text style={styles.socialButtonText}>Google</Text>
          </Pressable>
        </View>

        {/* Sign Up Redirect link footer */}
        <View style={styles.footerRow}>
          <Text style={styles.footerLabel}>Don't have an account?</Text>
          <Pressable onPress={() => router.push('/signup')} style={styles.signUpLink}>
            <Text style={styles.signUpLinkText}>Sign Up</Text>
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
    marginBottom: 24,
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
    marginBottom: 16,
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
    marginBottom: 16,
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
  forgotPassword: {
    alignSelf: 'flex-end',
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  forgotPasswordText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  ctaWrapper: {
    width: '100%',
    marginTop: 10,
    marginBottom: 20,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    opacity: 0.65,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    fontSize: 12,
    color: COLORS.mutedText,
    fontWeight: '600',
    marginHorizontal: 16,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  socialRow: {
    flexDirection: 'row',
    gap: 16,
    marginVertical: 12,
    width: '100%',
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    borderRadius: 16,
    backgroundColor: COLORS.cardWhite,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#161A1D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textBlack,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  appleDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#000000',
  },
  googleCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primaryCoral,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 10,
    gap: 6,
  },
  footerLabel: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  signUpLink: {
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  signUpLinkText: {
    fontSize: 14,
    fontWeight: '750',
    color: COLORS.primaryCoral,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
});
