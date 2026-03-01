import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import LanguageToggle from '../components/LanguageToggle';
import SvgPlaceholder from '../components/SvgPlaceholder';
import { COLORS, FONTS, RADIUS, SHADOWS, AMD_FOOTER_TEXT } from '../theme';

const LANGUAGE_PREVIEWS = {
  english: {
    greeting: 'Hello! Welcome to EduCoach AI.',
    hint: 'Hint: Think about how each layer transforms the input data.',
    explanation: 'Explanation: A neural network learns by adjusting weights through backpropagation.',
  },
  tamil: {
    greeting: 'வணக்கம்! EduCoach AI-க்கு வரவேற்கிறோம்.',
    hint: 'குறிப்பு: ஒவ்வொரு அடுக்கும் உள்ளீட்டு தரவை எவ்வாறு மாற்றுகிறது என்று சிந்தியுங்கள்.',
    explanation: 'விளக்கம்: ஒரு நரம்பியல் வலையமைப்பு பின்னோக்கி பரவல் மூலம் எடைகளை சரிசெய்வதன் மூலம் கற்றுக்கொள்கிறது.',
  },
  hindi: {
    greeting: 'नमस्ते! EduCoach AI में आपका स्वागत है।',
    hint: 'संकेत: सोचिए कि प्रत्येक परत इनपुट डेटा को कैसे बदलती है।',
    explanation: 'स्पष्टीकरण: एक न्यूरल नेटवर्क बैकप्रॉपगेशन के माध्यम से वेट्स को समायोजित करके सीखता है।',
  },
  telugu: {
    greeting: 'నమస్కారం! EduCoach AI కి స్వాగతం.',
    hint: 'సూచన: ప్రతి లేయర్ ఇన్‌పుట్ డేటాను ఎలా మారుస్తుందో ఆలోచించండి.',
    explanation: 'వివరణ: బ్యాక్‌ప్రొపగేషన్ ద్వారా వెయిట్‌లను సర్దుబాటు చేయడం ద్వారా న్యూరల్ నెట్‌వర్క్ నేర్చుకుంటుంది.',
  },
};

const LanguageSettingsScreen = () => {
  const { language, changeLanguage } = useAppContext();
  const preview = LANGUAGE_PREVIEWS[language] || LANGUAGE_PREVIEWS.english;

  const LANGUAGE_INFO = [
    { code: 'english', name: 'English', family: 'Indo-European', speakers: '1.5B+ speakers', nativeName: 'English', script: 'Latin' },
    { code: 'tamil', name: 'Tamil', family: 'Dravidian', speakers: '80M+ speakers', nativeName: 'தமிழ்', script: 'Tamil script' },
    { code: 'hindi', name: 'Hindi', family: 'Indo-Aryan', speakers: '600M+ speakers', nativeName: 'हिन्दी', script: 'Devanagari' },
    { code: 'telugu', name: 'Telugu', family: 'Dravidian', speakers: '90M+ speakers', nativeName: 'తెలుగు', script: 'Telugu script' },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4}}>
            <SvgPlaceholder name="icon-globe" width={22} height={22} color={COLORS.primary} />
            <Text style={styles.title}>Language Settings</Text>
          </View>
          <Text style={styles.subtitle}>
            Switch languages to learn in your preferred tongue. All AI explanations, hints, and UI will update instantly.
          </Text>
        </View>

        {/* Language Toggle */}
        <View style={styles.card}>
          <LanguageToggle
            selectedLanguage={language}
            onLanguageChange={changeLanguage}
          />
        </View>

        {/* Live Preview */}
        <View style={styles.previewCard}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12}}>
            <SvgPlaceholder name="icon-eye" width={18} height={18} color={COLORS.primary} />
            <Text style={styles.previewTitle}>Live Preview</Text>
          </View>
          <Text style={styles.previewLabel}>Greeting</Text>
          <Text style={styles.previewText}>{preview.greeting}</Text>
          <View style={styles.previewDivider} />
          <Text style={styles.previewLabel}>AI Hint (Sample)</Text>
          <Text style={styles.previewText}>{preview.hint}</Text>
          <View style={styles.previewDivider} />
          <Text style={styles.previewLabel}>Explanation (Sample)</Text>
          <Text style={styles.previewText}>{preview.explanation}</Text>
        </View>

        {/* Language Info Cards */}
        <Text style={styles.sectionTitle}>Supported Languages</Text>
        {LANGUAGE_INFO.map(lang => {
          const isActive = language === lang.code;
          return (
            <TouchableOpacity
              key={lang.code}
              style={[styles.langInfoCard, isActive && styles.langInfoCardActive]}
              onPress={() => changeLanguage(lang.code)}
              activeOpacity={0.7}
            >
              <View style={styles.langInfoLeft}>
                <SvgPlaceholder
                  name={`flag-${lang.code}`}
                  width={36}
                  height={36}
                  color={isActive ? COLORS.primary : COLORS.textSecondary}
                  backgroundColor={isActive ? COLORS.primaryLight : COLORS.surfaceElevated}
                />
              </View>
              <View style={styles.langInfoMid}>
                <View style={styles.langNameRow}>
                  <Text style={[styles.langName, isActive && styles.langNameActive]}>
                    {lang.name}
                  </Text>
                  <Text style={styles.langNativeName}>{lang.nativeName}</Text>
                </View>
                <Text style={styles.langFamily}>{lang.family} · {lang.script}</Text>
                <Text style={styles.langSpeakers}>{lang.speakers}</Text>
              </View>
              {isActive && (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>Active</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Accessibility Note */}
        <View style={styles.a11yCard}>
          <View style={{marginTop: 2}}>
            <SvgPlaceholder name="icon-accessibility" width={20} height={20} color={COLORS.primary} />
          </View>
          <View style={styles.a11yContent}>
            <Text style={styles.a11yTitle}>Accessibility Note</Text>
            <Text style={styles.a11yText}>
              EduCoach AI supports right-to-left layouts and dynamic text sizes. All content adapts to your system accessibility settings.
            </Text>
          </View>
        </View>

        {/* AMD Footer */}
        <View style={styles.amdFooter}>
          <Text style={styles.amdText}>{AMD_FOOTER_TEXT}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 100, paddingTop: 56 },
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20, fontFamily: FONTS.regular },
  card: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 16,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 20,
  },
  previewCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 16,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.primaryBorder,
    backgroundColor: COLORS.primaryLight, marginBottom: 20,
  },
  previewTitle: { fontSize: 13, fontWeight: '700', color: COLORS.primary, fontFamily: FONTS.bold },
  previewLabel: { fontSize: 10, fontWeight: '700', color: COLORS.primary, letterSpacing: 0.5, fontFamily: FONTS.bold, textTransform: 'uppercase' },
  previewText: { fontSize: 14, color: COLORS.textPrimary, lineHeight: 21, marginBottom: 8, fontFamily: FONTS.regular },
  previewDivider: { height: 1, backgroundColor: COLORS.primaryBorder, marginVertical: 8 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold, marginBottom: 12 },
  langInfoCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: 14,
    ...SHADOWS.soft, borderWidth: 1.5, borderColor: COLORS.borderLight, marginBottom: 10,
  },
  langInfoCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  langInfoLeft: {},
  langInfoMid: { flex: 1 },
  langNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  langName: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  langNameActive: { color: COLORS.primary },
  langNativeName: { fontSize: 14, color: COLORS.textSecondary, fontFamily: FONTS.regular },
  langFamily: { fontSize: 11, color: COLORS.textTertiary, marginTop: 2, fontFamily: FONTS.regular },
  langSpeakers: { fontSize: 11, color: COLORS.textSecondary, marginTop: 1, fontFamily: FONTS.regular },
  activeBadge: { backgroundColor: COLORS.primary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full },
  activeBadgeText: { fontSize: 11, fontWeight: '700', color: '#FFF', fontFamily: FONTS.bold },
  a11yCard: {
    flexDirection: 'row', gap: 12, alignItems: 'flex-start',
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 14,
    ...SHADOWS.soft, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 20,
  },
  a11yContent: { flex: 1 },
  a11yTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold, marginBottom: 4 },
  a11yText: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 18, fontFamily: FONTS.regular },
  amdFooter: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    borderWidth: 1, borderColor: COLORS.borderLight,
  },
  amdText: { fontSize: 11, color: COLORS.textTertiary, lineHeight: 16, fontFamily: FONTS.regular },
});

export default LanguageSettingsScreen;