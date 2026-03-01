import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

const HINT_STYLES = {
  hint1: {
    icon: '💡',
    accent: COLORS.hintOrange,
    bgColor: '#FFF8F0',
    borderColor: '#FFD9A8',
    label: 'Hint 1',
  },
  hint2: {
    icon: '🔍',
    accent: COLORS.hintBlue,
    bgColor: '#F0F6FF',
    borderColor: '#B8D4FF',
    label: 'Hint 2',
  },
  final: {
    icon: '✨',
    accent: COLORS.primary,
    bgColor: COLORS.primaryLight,
    borderColor: COLORS.primaryBorder,
    label: 'Step-by-Step Explanation',
  },
  why: {
    icon: '🧠',
    accent: COLORS.success,
    bgColor: '#F0FFF4',
    borderColor: '#A8DDB8',
    label: 'Why This Works',
  },
};

const HintCard = ({ type = 'hint1', content, animateIn = true }) => {
  const config = HINT_STYLES[type] || HINT_STYLES.hint1;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    if (animateIn && content) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [content]);

  if (!content) return null;

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: config.bgColor,
          borderColor: config.borderColor,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: config.accent + '22' }]}>
          <Text style={styles.icon}>{config.icon}</Text>
        </View>
        <Text style={[styles.label, { color: config.accent }]}>{config.label}</Text>
      </View>
      <Text style={styles.content}>{content}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    padding: 16,
    borderWidth: 1.5,
    marginBottom: 12,
    ...SHADOWS.soft,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
    fontFamily: FONTS.bold,
  },
  content: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textPrimary,
    fontFamily: FONTS.regular,
  },
});

export default HintCard;