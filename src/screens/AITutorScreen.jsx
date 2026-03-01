import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import HintCard from '../components/HintCard';
import ExplanationBox from '../components/ExplanationBox';
import LanguageToggle from '../components/LanguageToggle';
import IntegrityNotice from '../components/IntegrityNotice';
import SvgPlaceholder from '../components/SvgPlaceholder';
import { COLORS, FONTS, RADIUS, SHADOWS, AMD_FOOTER_TEXT } from '../theme';
import tutorData from '../data/aiTutorResponses.json';

const simulateAIResponse = (delay = 1200) =>
  new Promise(resolve => setTimeout(resolve, delay));

const HINT_STAGE = { NONE: 0, HINT1: 1, HINT2: 2, FINAL: 3 };

const AITutorScreen = () => {
  const { language, changeLanguage } = useAppContext();
  const [question, setQuestion] = useState('');
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [hintStage, setHintStage] = useState(HINT_STAGE.NONE);
  const [loading, setLoading] = useState(false);
  const [currentResponse, setCurrentResponse] = useState(null);
  const scrollRef = useRef(null);

  const findResponse = q => {
    const lower = q.toLowerCase();
    return (
      tutorData.responses.find(r => lower.includes(r.question.toLowerCase().split(' ').slice(0, 3).join(' '))) ||
      tutorData.responses[0]
    );
  };

  const handleGetHint = async () => {
    if (!question.trim() && !activeQuestion) return;
    setLoading(true);
    await simulateAIResponse(1000);
    const resp = findResponse(question || activeQuestion);
    setCurrentResponse(resp);
    setActiveQuestion(question || activeQuestion);
    setHintStage(HINT_STAGE.HINT1);
    setLoading(false);
    setTimeout(() => scrollRef.current?.scrollTo({ y: 300, animated: true }), 300);
  };

  const handleNextHint = async () => {
    if (!currentResponse) return;
    setLoading(true);
    await simulateAIResponse(800);
    setHintStage(HINT_STAGE.HINT2);
    setLoading(false);
  };

  const handleExplainStep = async () => {
    if (!currentResponse) return;
    setLoading(true);
    await simulateAIResponse(1200);
    setHintStage(HINT_STAGE.FINAL);
    setLoading(false);
  };

  const handleReset = () => {
    setQuestion('');
    setActiveQuestion(null);
    setHintStage(HINT_STAGE.NONE);
    setCurrentResponse(null);
  };

  const getLangContent = () => {
    if (!currentResponse) return null;
    return currentResponse[language] || currentResponse.english;
  };

  const SAMPLE_QUESTIONS = [
    'How does backpropagation work?',
    'What is gradient descent?',
    'Explain neural networks',
  ];

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 6}}>
              <SvgPlaceholder name="icon-bot" width={22} height={22} color={COLORS.primary} />
              <Text style={styles.headerTitle} numberOfLines={1}>AI Tutor</Text>
            </View>
            <Text style={styles.headerSubtitle} numberOfLines={2}>Ask anything, learn step-by-step</Text>
          </View>
          <View style={styles.headerRight}>
            <LanguageToggle
              selectedLanguage={language}
              onLanguageChange={changeLanguage}
              compact
            />
          </View>
        </View>

        {/* Explainability Notice */}
        <View style={styles.explainBanner}>
          <View style={{marginTop: 2}}>
            <SvgPlaceholder name="icon-lightbulb" width={16} height={16} color="#92400E" />
          </View>
          <Text style={styles.explainText}>
            EduCoach AI gives hints first — helping you <Text style={styles.bold}>think before revealing answers</Text>. This builds deeper understanding.
          </Text>
        </View>

        {/* Input Area */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Your Question</Text>
          <TextInput
            style={styles.textArea}
            placeholder="e.g. How does backpropagation work?"
            placeholderTextColor={COLORS.textTertiary}
            value={question}
            onChangeText={setQuestion}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          {/* Sample Questions */}
          {!activeQuestion && (
            <View style={styles.samplesWrap}>
              <Text style={styles.samplesLabel}>Try asking:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.samplesRow}>
                  {SAMPLE_QUESTIONS.map(q => (
                    <TouchableOpacity
                      key={q}
                      style={styles.sampleChip}
                      onPress={() => setQuestion(q)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.sampleText}>{q}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.primaryBtn, (loading || (!question.trim() && !activeQuestion)) && styles.btnDisabled]}
              onPress={hintStage === HINT_STAGE.NONE ? handleGetHint : handleNextHint}
              disabled={loading || (!question.trim() && !activeQuestion)}
              activeOpacity={0.8}
            >
              {loading && hintStage <= HINT_STAGE.HINT1 ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Text style={styles.primaryBtnText}>
                  {hintStage === HINT_STAGE.NONE ? 'Get Hint' : 'Next Hint'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.secondaryBtn, (!currentResponse || loading) && styles.btnDisabled]}
              onPress={handleExplainStep}
              disabled={!currentResponse || loading}
              activeOpacity={0.8}
            >
              {loading && hintStage >= HINT_STAGE.HINT2 ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <Text style={styles.secondaryBtnText}>Explain Step-by-Step</Text>
              )}
            </TouchableOpacity>
          </View>

          {activeQuestion && (
            <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.resetText}>Clear & Start Over</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Active Question Display */}
        {activeQuestion && (
          <View style={styles.activeQuestion}>
            <Text style={styles.activeQLabel}>Answering:</Text>
            <Text style={styles.activeQText}>"{activeQuestion}"</Text>
          </View>
        )}

        {/* AI Response Area */}
        {hintStage >= HINT_STAGE.HINT1 && getLangContent() && (
          <View style={styles.responseArea}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14}}>
              <SvgPlaceholder name="icon-brain" width={18} height={18} color={COLORS.primary} />
              <Text style={styles.responseHeader}>AI Response</Text>
            </View>

            <HintCard
              type="hint1"
              content={getLangContent()?.hint1}
              animateIn
            />

            {hintStage >= HINT_STAGE.HINT2 && (
              <HintCard
                type="hint2"
                content={getLangContent()?.hint2}
                animateIn
              />
            )}

            {hintStage >= HINT_STAGE.FINAL && (
              <>
                <HintCard
                  type="final"
                  content={getLangContent()?.finalExplanation}
                  animateIn
                />
                <ExplanationBox
                  icon="INFO"
                  title="Why This Works"
                  content={getLangContent()?.whyThisWorks}
                  variant="success"
                />

                {/* Academic Integrity */}
                <IntegrityNotice
                  originalityScore={94}
                  aiUsageNote="This explanation was generated by EduCoach AI using guided hint scaffolding. Review and verify your understanding before using in submissions."
                  citationSuggestion="For deeper study, cite: Goodfellow et al. (2016) — Deep Learning. MIT Press."
                  transparencyRating="Responsible AI Use ✓"
                  collapsible
                />
              </>
            )}
          </View>
        )}

        {/* AMD Footer */}
        <View style={styles.amdFooter}>
          <Text style={styles.amdText}>{AMD_FOOTER_TEXT}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 30 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 16,
  },
  headerLeft: { flex: 1, marginRight: 12 },
  headerRight: { flexShrink: 1, maxWidth: '55%' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  headerSubtitle: { fontSize: 13, color: COLORS.textSecondary, fontFamily: FONTS.regular, marginTop: 4 },
  explainBanner: {
    flexDirection: 'row', gap: 10, alignItems: 'flex-start',
    backgroundColor: '#FFFBEB', borderRadius: RADIUS.md, padding: 12,
    borderWidth: 1, borderColor: '#FDE68A', marginBottom: 16,
  },
  explainText: { flex: 1, fontSize: 13, color: '#92400E', lineHeight: 20, fontFamily: FONTS.regular },
  bold: { fontWeight: '700', fontFamily: FONTS.bold },
  inputCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 16,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 16,
  },
  inputLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 8, fontFamily: FONTS.semiBold, textTransform: 'uppercase', letterSpacing: 0.2 },
  textArea: {
    borderWidth: 1.5, borderColor: COLORS.border, borderRadius: RADIUS.md,
    padding: 12, fontSize: 14, color: COLORS.textPrimary,
    backgroundColor: COLORS.background, fontFamily: FONTS.regular,
    minHeight: 80, marginBottom: 12,
  },
  samplesWrap: { marginBottom: 14 },
  samplesLabel: { fontSize: 11, color: COLORS.textTertiary, marginBottom: 6, fontFamily: FONTS.regular },
  samplesRow: { flexDirection: 'row', gap: 8 },
  sampleChip: {
    backgroundColor: COLORS.primaryLight, paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: RADIUS.full, borderWidth: 1, borderColor: COLORS.primaryBorder,
  },
  sampleText: { fontSize: 12, color: COLORS.primary, fontFamily: FONTS.semiBold, fontWeight: '600' },
  actionRow: { flexDirection: 'row', gap: 10 },
  actionBtn: { flex: 1, borderRadius: RADIUS.md, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  primaryBtn: { backgroundColor: COLORS.primary, ...SHADOWS.elevated },
  secondaryBtn: { backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.primary },
  btnDisabled: { opacity: 0.45 },
  primaryBtnText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF', fontFamily: FONTS.bold },
  secondaryBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.primary, fontFamily: FONTS.bold },
  resetBtn: { marginTop: 10, alignItems: 'center', paddingVertical: 4 },
  resetText: { fontSize: 12, color: COLORS.textTertiary, fontFamily: FONTS.regular },
  activeQuestion: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    borderLeftWidth: 3, borderLeftColor: COLORS.primary, marginBottom: 16,
    ...SHADOWS.soft,
  },
  activeQLabel: { fontSize: 11, color: COLORS.primary, fontWeight: '600', fontFamily: FONTS.semiBold, marginBottom: 3 },
  activeQText: { fontSize: 14, color: COLORS.textPrimary, fontFamily: FONTS.regular, fontStyle: 'italic' },
  responseArea: { marginBottom: 20 },
  responseHeader: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  amdFooter: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    borderWidth: 1, borderColor: COLORS.borderLight, marginTop: 8,
  },
  amdText: { fontSize: 11, color: COLORS.textTertiary, lineHeight: 16, fontFamily: FONTS.regular },
});

export default AITutorScreen;