import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

const ExplanationBox = ({ title, content, icon = '📖', variant = 'default' }) => {
  if (!content) return null;

  const variantStyles = {
    default: {
      bg: COLORS.surface,
      border: COLORS.borderLight,
      titleColor: COLORS.textPrimary,
    },
    primary: {
      bg: COLORS.primaryLight,
      border: COLORS.primaryBorder,
      titleColor: COLORS.primary,
    },
    success: {
      bg: '#F0FFF4',
      border: '#A8DDB8',
      titleColor: COLORS.success,
    },
  };

  const vs = variantStyles[variant] || variantStyles.default;

  return (
    <View style={[styles.box, { backgroundColor: vs.bg, borderColor: vs.border }]}>
      <View style={styles.titleRow}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.title, { color: vs.titleColor }]}>{title}</Text>
      </View>
      <Text style={styles.content}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    borderRadius: RADIUS.lg,
    padding: 16,
    borderWidth: 1.5,
    marginBottom: 12,
    ...SHADOWS.soft,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.bold,
    flex: 1,
  },
  content: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textPrimary,
    fontFamily: FONTS.regular,
  },
});

export default ExplanationBox;