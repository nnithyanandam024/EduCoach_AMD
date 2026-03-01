import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import SvgPlaceholder from '../components/SvgPlaceholder';
import { COLORS, FONTS, RADIUS, SHADOWS, AMD_FOOTER_TEXT } from '../theme';

const COURSES = [
  'Data Science & AI Fundamentals',
  'Web Development',
  'Python for Beginners',
  'Machine Learning',
  'Mobile App Development',
];

const LANGUAGES = [
  { code: 'english', label: 'English', native: 'English' },
  { code: 'tamil', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'telugu', label: 'Telugu', native: 'తెలుగు' },
];

const LoginScreen = () => {
  const { login } = useAppContext();
  const [name, setName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
  const [selectedLang, setSelectedLang] = useState('english');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!name.trim()) {
      setError('Please enter your name to continue.');
      return;
    }
    setError('');
    login(name.trim(), selectedCourse, selectedLang);
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <View style={styles.hero}>
          <View style={styles.logoRow}>
            <SvgPlaceholder
              name="brain-ai"
              width={56}
              height={56}
              color={COLORS.primary}
              backgroundColor={COLORS.primaryLight}
            />
          </View>
          <Text style={styles.appName}>EduCoach AI</Text>
          <Text style={styles.tagline}>
            Your personalized AI learning companion
          </Text>
          <View style={styles.heroBadges}>
            <View style={styles.badge}>
              <SvgPlaceholder name="icon-brain" width={14} height={14} color={COLORS.primary} />
              <Text style={styles.badgeText}>Adaptive</Text>
            </View>
            <View style={styles.badge}>
              <SvgPlaceholder name="icon-globe" width={14} height={14} color={COLORS.primary} />
              <Text style={styles.badgeText}>Multilingual</Text>
            </View>
            <View style={styles.badge}>
              <SvgPlaceholder name="icon-shield" width={14} height={14} color={COLORS.primary} />
              <Text style={styles.badgeText}>Ethical AI</Text>
            </View>
          </View>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Start Your Learning Journey</Text>

          {/* Name Input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={[styles.input, error && styles.inputError]}
              placeholder="e.g. Priya Sharma"
              placeholderTextColor={COLORS.textTertiary}
              value={name}
              onChangeText={text => {
                setName(text);
                if (error) setError('');
              }}
              returnKeyType="done"
              autoCapitalize="words"
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>

          {/* Course Selection */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Select Course / Skill</Text>
            <View style={styles.courseList}>
              {COURSES.map(course => (
                <TouchableOpacity
                  key={course}
                  style={[
                    styles.courseChip,
                    selectedCourse === course && styles.courseChipActive,
                  ]}
                  onPress={() => setSelectedCourse(course)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.courseChipText,
                      selectedCourse === course && styles.courseChipTextActive,
                    ]}
                    numberOfLines={1}
                  >
                    {course}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Language Selection */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Preferred Language</Text>
            <View style={styles.langRow}>
              {LANGUAGES.map(lang => {
                const active = selectedLang === lang.code;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    style={[styles.langCard, active && styles.langCardActive]}
                    onPress={() => setSelectedLang(lang.code)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.langNative, active && styles.langNativeActive]}>
                      {lang.native}
                    </Text>
                    <Text style={[styles.langEnglish, active && styles.langEnglishActive]}>
                      {lang.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleLogin}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>Begin Learning →</Text>
        </TouchableOpacity>

        {/* AMD Footer */}
        <View style={styles.amdFooter}>
          <SvgPlaceholder name="amd" width={24} height={24} color="#ED1C24" backgroundColor="#FFF" />
          <Text style={styles.amdText}>{AMD_FOOTER_TEXT}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoRow: {
    marginBottom: 12,
  },
  appName: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: FONTS.bold,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 6,
    textAlign: 'center',
    fontFamily: FONTS.regular,
    lineHeight: 22,
  },
  heroBadges: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  badgeText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    fontFamily: FONTS.semiBold,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: 20,
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    fontFamily: FONTS.bold,
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
    fontFamily: FONTS.regular,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginTop: 5,
    fontFamily: FONTS.regular,
  },
  courseList: {
    gap: 8,
  },
  courseChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  courseChipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  courseChipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  courseChipTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
    fontFamily: FONTS.semiBold,
  },
  langRow: {
    flexDirection: 'row',
    gap: 8,
  },
  langCard: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  langCardActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  langNative: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
    fontFamily: FONTS.semiBold,
  },
  langNativeActive: {
    color: COLORS.primary,
  },
  langEnglish: {
    fontSize: 10,
    color: COLORS.textTertiary,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
  langEnglishActive: {
    color: COLORS.primaryDark,
  },
  ctaButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 16,
    alignItems: 'center',
    ...SHADOWS.elevated,
    marginBottom: 24,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: FONTS.bold,
    letterSpacing: 0.3,
  },
  amdFooter: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  amdText: {
    flex: 1,
    fontSize: 11,
    color: COLORS.textTertiary,
    lineHeight: 16,
    fontFamily: FONTS.regular,
  },
});

export default LoginScreen;