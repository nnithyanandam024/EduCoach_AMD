import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import ProgressCard from '../components/ProgressCard';
import SvgPlaceholder from '../components/SvgPlaceholder';
import { COLORS, FONTS, RADIUS, SHADOWS, AMD_FOOTER_TEXT } from '../theme';
import learningProgressData from '../data/learningProgress.json';

const simulateApiCall = (data, delay = 800) =>
  new Promise(resolve => setTimeout(() => resolve(data), delay));

const DashboardScreen = ({ navigation }) => {
  const { studentName, selectedCourse, logout } = useAppContext();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    simulateApiCall(learningProgressData).then(data => {
      setProgress(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loaderText}>Loading your dashboard...</Text>
      </View>
    );
  }

  const { progressPercentage, weakTopics, completedTopics, recommendedNextLesson, weeklyGoal, weeklyCompleted } = progress;
  const initials = studentName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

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
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.studentName}>{studentName}</Text>
            <Text style={styles.courseName}>{selectedCourse}</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={logout}>
            <Text style={styles.avatarText}>{initials}</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Goal Strip */}
        <View style={styles.weeklyStrip}>
          <SvgPlaceholder name="icon-goal" width={20} height={20} color={COLORS.primary} />
          <Text style={styles.weeklyText}>
            Weekly Goal: {weeklyCompleted}/{weeklyGoal} lessons completed
          </Text>
          <View style={[styles.streakBadge]}>
            <Text style={styles.streakText}>12 day streak</Text>
          </View>
        </View>

        {/* Progress Card */}
        <ProgressCard
          percentage={progressPercentage}
          label="Course Progress"
          sublabel={`${completedTopics.length} of ${completedTopics.length + weakTopics.length} topics`}
        />

        {/* Recommended Lesson */}
        <View style={styles.recommendCard}>
          <View style={styles.recommendHeader}>
            <SvgPlaceholder name="icon-star" width={16} height={16} color={COLORS.primary} />
            <Text style={styles.recommendTitle}>Recommended Next</Text>
          </View>
          <Text style={styles.lessonTitle}>{recommendedNextLesson.title}</Text>
          <Text style={styles.lessonDesc}>{recommendedNextLesson.description}</Text>
          <View style={styles.lessonMeta}>
            <View style={styles.metaChip}>
              <Text style={styles.metaText}>Duration: {recommendedNextLesson.duration}</Text>
            </View>
            <View style={styles.metaChip}>
              <Text style={styles.metaText}>Level: {recommendedNextLesson.difficulty}</Text>
            </View>
            <View style={styles.metaChip}>
              <Text style={styles.metaText}>Mod: {recommendedNextLesson.module}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => navigation.navigate('AITutor')}
            activeOpacity={0.85}
          >
            <Text style={styles.startButtonText}>Start Learning →</Text>
          </TouchableOpacity>
        </View>

        {/* Weak Topics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Focus Areas</Text>
            <Text style={styles.sectionSubtitle}>{weakTopics.length} topics need attention</Text>
          </View>
          {weakTopics.map(topic => (
            <TouchableOpacity
              key={topic.id}
              style={styles.topicRow}
              onPress={() => navigation.navigate('AITutor')}
              activeOpacity={0.7}
            >
              <View style={styles.topicInfo}>
                <Text style={styles.topicName}>{topic.topic}</Text>
                <View style={[
                  styles.priorityChip,
                  topic.priority === 'high' ? styles.priorityHigh : styles.priorityMed,
                ]}>
                  <Text style={[
                    styles.priorityText,
                    topic.priority === 'high' ? styles.priorityHighText : styles.priorityMedText,
                  ]}>
                    {topic.priority === 'high' ? '↑ High' : '→ Medium'}
                  </Text>
                </View>
              </View>
              <View style={styles.topicScoreWrap}>
                <Text style={styles.topicScore}>{topic.score}%</Text>
                <View style={styles.topicTrack}>
                  <View style={[styles.topicFill, { width: `${topic.score}%`, backgroundColor: topic.score < 55 ? COLORS.error : COLORS.warning }]} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Completed Topics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Completed Topics</Text>
          </View>
          <View style={styles.completedGrid}>
            {completedTopics.map(topic => (
              <View key={topic.id} style={styles.completedChip}>
                <Text style={styles.completedText}>{topic.topic}</Text>
                <Text style={styles.completedScore}>{topic.score}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Nav */}
        <View style={styles.quickNav}>
          {[
            { id: 'ai', svg: 'icon-bot', label: 'AI Tutor', screen: 'AITutor' },
            { id: 'fb', svg: 'icon-feedback', label: 'Feedback', screen: 'Feedback' },
            { id: 'lang', svg: 'icon-globe', label: 'Language', screen: 'LanguageSettings' },
          ].map(item => (
            <TouchableOpacity
              key={item.screen}
              style={styles.quickCard}
              onPress={() => navigation.navigate(item.screen)}
              activeOpacity={0.7}
            >
              <View style={styles.quickIconWrap}>
                <SvgPlaceholder name={item.svg} width={24} height={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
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
  loaderContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  loaderText: { marginTop: 12, color: COLORS.textSecondary, fontFamily: FONTS.regular, fontSize: 14 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  greeting: { fontSize: 13, color: COLORS.textSecondary, fontFamily: FONTS.regular },
  studentName: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, fontFamily: FONTS.bold, marginTop: 2 },
  courseName: { fontSize: 12, color: COLORS.primary, fontWeight: '600', fontFamily: FONTS.semiBold, marginTop: 2 },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    ...SHADOWS.card,
  },
  avatarText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', fontFamily: FONTS.bold },
  weeklyStrip: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    marginBottom: 16, borderWidth: 1, borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  weeklyIcon: { fontSize: 16 },
  weeklyText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, fontFamily: FONTS.regular },
  streakBadge: { backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.full },
  streakText: { fontSize: 11, color: '#B45309', fontWeight: '600', fontFamily: FONTS.semiBold },
  recommendCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl, padding: 20,
    ...SHADOWS.card, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: 20, marginTop: 16,
  },
  recommendHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  recommendIcon: { fontSize: 16 },
  recommendTitle: { fontSize: 12, fontWeight: '700', color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 0.5, fontFamily: FONTS.bold },
  lessonTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold, marginBottom: 6 },
  lessonDesc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20, fontFamily: FONTS.regular, marginBottom: 12 },
  lessonMeta: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  metaChip: { backgroundColor: COLORS.background, paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full, borderWidth: 1, borderColor: COLORS.border },
  metaText: { fontSize: 11, color: COLORS.textSecondary, fontFamily: FONTS.regular },
  startButton: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 13, alignItems: 'center', ...SHADOWS.elevated },
  startButtonText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF', fontFamily: FONTS.bold },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, fontFamily: FONTS.bold },
  sectionSubtitle: { fontSize: 12, color: COLORS.textTertiary, fontFamily: FONTS.regular },
  topicRow: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 14,
    marginBottom: 8, ...SHADOWS.soft, borderWidth: 1, borderColor: COLORS.borderLight,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  topicInfo: { flex: 1, gap: 4 },
  topicName: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, fontFamily: FONTS.semiBold },
  priorityChip: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: RADIUS.full },
  priorityHigh: { backgroundColor: '#FEE2E2' },
  priorityMed: { backgroundColor: '#FEF3C7' },
  priorityText: { fontSize: 10, fontWeight: '600', fontFamily: FONTS.semiBold },
  priorityHighText: { color: '#DC2626' },
  priorityMedText: { color: '#B45309' },
  topicScoreWrap: { alignItems: 'flex-end', gap: 4, minWidth: 60 },
  topicScore: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary, fontFamily: FONTS.bold },
  topicTrack: { width: 60, height: 4, backgroundColor: COLORS.trackBg, borderRadius: RADIUS.full, overflow: 'hidden' },
  topicFill: { height: '100%', borderRadius: RADIUS.full },
  completedGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  completedChip: {
    backgroundColor: COLORS.successLight, paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: RADIUS.full, flexDirection: 'row', gap: 6, alignItems: 'center',
    borderWidth: 1, borderColor: '#A7F3D0',
  },
  completedText: { fontSize: 12, color: '#065F46', fontFamily: FONTS.semiBold, fontWeight: '600' },
  completedScore: { fontSize: 11, color: COLORS.success, fontFamily: FONTS.bold, fontWeight: '700' },
  quickNav: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  quickCard: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: 14,
    alignItems: 'center', ...SHADOWS.soft, borderWidth: 1, borderColor: COLORS.borderLight, gap: 6,
  },
  quickIconWrap: { marginBottom: 4 },
  quickLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, fontFamily: FONTS.semiBold },
  amdFooter: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 12,
    borderWidth: 1, borderColor: COLORS.borderLight,
  },
  amdText: { fontSize: 11, color: COLORS.textTertiary, lineHeight: 16, fontFamily: FONTS.regular },
});

export default DashboardScreen;