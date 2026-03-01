import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import IntegrityNotice from '../components/IntegrityNotice';
import SvgPlaceholder from '../components/SvgPlaceholder';
import { COLORS, FONTS, RADIUS, SHADOWS, AMD_FOOTER_TEXT } from '../theme';
import rubricData from '../data/rubricFeedback.json';

const simulateApiCall = (data, delay = 900) =>
  new Promise(resolve => setTimeout(() => resolve(data), delay));

const ScoreRing = ({ score, max = 10 }) => {
  const pct = (score / max) * 100;
  const color = pct >= 75 ? COLORS.success : pct >= 55 ? COLORS.primary : COLORS.warning;

  return (
    <View style={styles.ringContainer}>
      <View style={[styles.ringOuter, { borderColor: color + '33' }]}>
        <View style={[styles.ringInner, { borderColor: color }]}>
          <Text style={[styles.ringScore, { color }]}>{score}</Text>
          <Text style={styles.ringMax}>/ {max}</Text>
        </View>
      </View>
      <Text style={[styles.ringLabel, { color }]}>
        {pct >= 75 ? 'Excellent' : pct >= 55 ? 'Good' : 'Needs Work'}
      </Text>
    </View>
  );
};

const RubricRow = ({ criterion, score, maxScore, feedback }) => {
  const pct = (score / maxScore) * 100;
  const barColor = pct >= 75 ? COLORS.success : pct >= 55 ? COLORS.primary : COLORS.warning;

  return (
    <View style={styles.rubricRow}>
      <View style={styles.rubricHeader}>
        <Text style={styles.rubricCriterion}>{criterion}</Text>
        <Text style={[styles.rubricScore, { color: barColor }]}>{score}/{maxScore}</Text>
      </View>
      <View style={styles.rubricTrack}>
        <View style={[styles.rubricFill, { width: `${pct}%`, backgroundColor: barColor }]} />
      </View>
      {feedback && <Text style={styles.rubricFeedback}>{feedback}</Text>}
    </View>
  );
};

const FeedbackScreen = () => {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    simulateApiCall(rubricData.feedback).then(data => {
      setFeedback(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loaderText}>Analyzing your work...</Text>
      </View>
    );
  }

  const { score, maxScore, topic, submittedOn, strengths, improvements, rubricBreakdown, academicIntegrity } = feedback;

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
            <SvgPlaceholder name="icon-feedback" width={22} height={22} color={COLORS.primary} />
            <Text style={styles.title}>Assessment Feedback</Text>
          </View>
          <Text style={styles.subtitle}>Detailed rubric-based evaluation</Text>
        </View>

        {/* Topic & Date */}
        <View style={styles.metaCard}>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>TOPIC</Text>
              <Text style={styles.metaValue}>{topic}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>SUBMITTED</Text>
              <Text style={styles.metaValue}>{submittedOn}</Text>
            </View>
          </View>
        </View>

        {/* Score Ring */}
        <View style={styles.scoreCard}>
          <ScoreRing score={score} max={maxScore} />
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreTitle}>Overall Score</Text>
            <Text style={styles.scoreDesc}>
              Based on conceptual understanding, mathematical accuracy, problem solving, clarity, and application.
            </Text>
          </View>
        </View>

        {/* Strengths */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <SvgPlaceholder name="icon-check-circle" width={18} height={18} color={COLORS.success} />
            <Text style={styles.sectionTitle}>Strengths</Text>
          </View>
          {strengths.map((s, i) => (
            <View key={i} style={styles.strengthItem}>
              <View style={styles.strengthDot} />
              <Text style={styles.strengthText}>{s}</Text>
            </View>
          ))}
        </View>

        {/* Improvements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <SvgPlaceholder name="icon-target" width={18} height={18} color={COLORS.warning} />
            <Text style={styles.sectionTitle}>Areas for Improvement</Text>
          </View>
          {improvements.map((item, i) => (
            <View key={i} style={styles.improvementItem}>
              <View style={styles.improvementDot} />
              <Text style={styles.improvementText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Rubric Breakdown */}
        <View style={styles.rubricCard}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16}}>
            <SvgPlaceholder name="icon-bar-chart" width={18} height={18} color={COLORS.primary} />
            <Text style={styles.rubricTitle}>Rubric Breakdown</Text>
          </View>
          {rubricBreakdown.map((item, i) => (
            <RubricRow
              key={i}
              criterion={item.criterion}
              score={item.score}
              maxScore={item.maxScore}
              feedback={item.feedback}
            />
          ))}
        </View>

        {/* Academic Integrity */}
        <IntegrityNotice
          originalityScore={academicIntegrity.originalityScore}
          aiUsageNote={academicIntegrity.aiUsageNote}
          citationSuggestion={academicIntegrity.citationSuggestion}
          transparencyRating={academicIntegrity.transparencyRating}
        />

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
  loader: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  loaderText: { marginTop: 12, color: COLORS.textSecondary, fontSize: 14, fontFamily: FONTS.regular },
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, fontFamily: FONTS.regular },
  metaCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 14,
    ...SHADOWS.soft, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 16,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaItem: { flex: 1 },
  metaLabel: { fontSize: 10, fontWeight: '700', color: COLORS.textTertiary, letterSpacing: 0.5, fontFamily: FONTS.bold },
  metaValue: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, fontFamily: FONTS.semiBold, marginTop: 3 },
  metaDivider: { width: 1, height: 32, backgroundColor: COLORS.borderLight, marginHorizontal: 16 },
  scoreCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 20,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 20,
    flexDirection: 'row', alignItems: 'center', gap: 20,
  },
  ringContainer: { alignItems: 'center' },
  ringOuter: { width: 88, height: 88, borderRadius: 44, borderWidth: 6, alignItems: 'center', justifyContent: 'center' },
  ringInner: { width: 68, height: 68, borderRadius: 34, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  ringScore: { fontSize: 22, fontWeight: '800', fontFamily: FONTS.bold },
  ringMax: { fontSize: 11, color: COLORS.textTertiary, fontFamily: FONTS.regular },
  ringLabel: { fontSize: 12, fontWeight: '700', fontFamily: FONTS.bold, marginTop: 6 },
  scoreInfo: { flex: 1 },
  scoreTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  scoreDesc: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 18, marginTop: 4, fontFamily: FONTS.regular },
  section: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: 16,
    ...SHADOWS.soft, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 16,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  strengthItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  strengthDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.success, marginTop: 6 },
  strengthText: { flex: 1, fontSize: 13, color: COLORS.textPrimary, lineHeight: 20, fontFamily: FONTS.regular },
  improvementItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  improvementDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.warning, marginTop: 6 },
  improvementText: { flex: 1, fontSize: 13, color: COLORS.textPrimary, lineHeight: 20, fontFamily: FONTS.regular },
  rubricCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 16,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 16,
  },
  rubricTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  rubricRow: { marginBottom: 14, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  rubricHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  rubricCriterion: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, fontFamily: FONTS.semiBold, flex: 1 },
  rubricScore: { fontSize: 13, fontWeight: '700', fontFamily: FONTS.bold },
  rubricTrack: { height: 6, backgroundColor: COLORS.trackBg, borderRadius: RADIUS.full, overflow: 'hidden', marginBottom: 5 },
  rubricFill: { height: '100%', borderRadius: RADIUS.full },
  rubricFeedback: { fontSize: 12, color: COLORS.textSecondary, fontFamily: FONTS.regular, lineHeight: 17 },
  amdFooter: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    borderWidth: 1, borderColor: COLORS.borderLight, marginTop: 16,
  },
  amdText: { fontSize: 11, color: COLORS.textTertiary, lineHeight: 16, fontFamily: FONTS.regular },
});

export default FeedbackScreen;