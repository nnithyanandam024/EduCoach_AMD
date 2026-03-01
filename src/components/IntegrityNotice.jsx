import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

const IntegrityNotice = ({
  originalityScore = 94,
  citationSuggestion,
  aiUsageNote,
  transparencyRating,
  collapsible = false,
}) => {
  const [expanded, setExpanded] = useState(!collapsible);

  const scoreColor =
    originalityScore >= 85
      ? COLORS.success
      : originalityScore >= 70
      ? COLORS.warning
      : COLORS.error;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => collapsible && setExpanded(prev => !prev)}
        activeOpacity={collapsible ? 0.7 : 1}
      >
        <View style={styles.titleRow}>
          <Text style={styles.shieldIcon}>🛡️</Text>
          <Text style={styles.title}>Academic Integrity</Text>
          {transparencyRating && (
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>{transparencyRating}</Text>
            </View>
          )}
        </View>
        {collapsible && (
          <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
        )}
      </TouchableOpacity>

      {expanded && (
        <View style={styles.body}>
          <View style={styles.scoreRow}>
            <View style={styles.scoreItem}>
              <Text style={[styles.scoreValue, { color: scoreColor }]}>
                {originalityScore}%
              </Text>
              <Text style={styles.scoreLabel}>Originality</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreItem}>
              <Text style={[styles.scoreValue, { color: COLORS.primary }]}>AI</Text>
              <Text style={styles.scoreLabel}>Assisted</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreItem}>
              <Text style={[styles.scoreValue, { color: COLORS.success }]}>✓</Text>
              <Text style={styles.scoreLabel}>Transparent</Text>
            </View>
          </View>

          {aiUsageNote && (
            <View style={styles.noteCard}>
              <Text style={styles.noteIcon}>🤖</Text>
              <Text style={styles.noteText}>{aiUsageNote}</Text>
            </View>
          )}

          {citationSuggestion && (
            <View style={[styles.noteCard, styles.citationCard]}>
              <Text style={styles.noteIcon}>📚</Text>
              <Text style={styles.noteText}>{citationSuggestion}</Text>
            </View>
          )}

          <View style={styles.principleRow}>
            {['Original Work', 'Cite Sources', 'Be Honest', 'Grow Skills'].map(p => (
              <View key={p} style={styles.principleChip}>
                <Text style={styles.principleText}>{p}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAFBFF',
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    overflow: 'hidden',
    ...SHADOWS.soft,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    backgroundColor: '#EEF2FF',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  shieldIcon: {
    fontSize: 18,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
  ratingBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  ratingText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: FONTS.semiBold,
  },
  chevron: {
    fontSize: 12,
    color: COLORS.primary,
  },
  body: {
    padding: 14,
    gap: 12,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  scoreItem: {
    alignItems: 'center',
    flex: 1,
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: '800',
    fontFamily: FONTS.bold,
  },
  scoreLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
  scoreDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.borderLight,
  },
  noteCard: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#F0F6FF',
    borderRadius: RADIUS.md,
    padding: 12,
    borderWidth: 1,
    borderColor: '#B8D4FF',
  },
  citationCard: {
    backgroundColor: '#F0FFF4',
    borderColor: '#A8DDB8',
  },
  noteIcon: {
    fontSize: 16,
    marginTop: 1,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  principleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  principleChip: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  principleText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
    fontFamily: FONTS.semiBold,
  },
});

export default IntegrityNotice;