import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

const LANGUAGE_OPTIONS = [
  { code: 'english', label: 'EN', fullLabel: 'English' },
  { code: 'tamil', label: 'தமிழ்', fullLabel: 'Tamil' },
  { code: 'hindi', label: 'हिन्दी', fullLabel: 'Hindi' },
  { code: 'telugu', label: 'తెలుగు', fullLabel: 'Telugu' },
];

const LanguageToggle = ({ selectedLanguage, onLanguageChange, compact = false }) => {
  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <Text style={styles.compactLabel}>🌐</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.compactRow}>
            {LANGUAGE_OPTIONS.map(lang => {
              const isSelected = selectedLanguage === lang.code;
              return (
                <TouchableOpacity
                  key={lang.code}
                  style={[
                    styles.compactChip,
                    isSelected && styles.compactChipActive,
                  ]}
                  onPress={() => onLanguageChange(lang.code)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.compactChipText,
                      isSelected && styles.compactChipTextActive,
                    ]}
                  >
                    {lang.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>🌐 Language</Text>
      <View style={styles.optionsGrid}>
        {LANGUAGE_OPTIONS.map(lang => {
          const isSelected = selectedLanguage === lang.code;
          return (
            <TouchableOpacity
              key={lang.code}
              style={[styles.optionCard, isSelected && styles.optionCardActive]}
              onPress={() => onLanguageChange(lang.code)}
              activeOpacity={0.7}
            >
              <Text style={[styles.nativeLabel, isSelected && styles.nativeLabelActive]}>
                {lang.label}
              </Text>
              <Text style={[styles.englishLabel, isSelected && styles.englishLabelActive]}>
                {lang.fullLabel}
              </Text>
              {isSelected && <View style={styles.activeDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 12,
    fontFamily: FONTS.semiBold,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionCard: {
    flex: 1,
    minWidth: 72,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
    position: 'relative',
  },
  optionCardActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  nativeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
    fontFamily: FONTS.semiBold,
  },
  nativeLabelActive: {
    color: COLORS.primary,
  },
  englishLabel: {
    fontSize: 11,
    color: COLORS.textTertiary,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
  englishLabelActive: {
    color: COLORS.primary,
  },
  activeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  // Compact styles
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  compactLabel: {
    fontSize: 16,
  },
  compactRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  compactChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    backgroundColor: COLORS.surface,
  },
  compactChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  compactChipText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: FONTS.semiBold,
    fontWeight: '600',
  },
  compactChipTextActive: {
    color: '#FFFFFF',
  },
});

export default LanguageToggle;