import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

const ProgressCard = ({ percentage = 0, label = 'Overall Progress', sublabel }) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: percentage,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const widthInterpolate = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const getProgressColor = () => {
    if (percentage >= 75) return COLORS.success;
    if (percentage >= 50) return COLORS.primary;
    return COLORS.warning;
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>{label}</Text>
          {sublabel && <Text style={styles.sublabel}>{sublabel}</Text>}
        </View>
        <View style={styles.percentageBadge}>
          <Text style={[styles.percentageText, { color: getProgressColor() }]}>
            {percentage}%
          </Text>
        </View>
      </View>
      <View style={styles.trackContainer}>
        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              {
                width: widthInterpolate,
                backgroundColor: getProgressColor(),
              },
            ]}
          />
        </View>
      </View>
      <View style={styles.milestones}>
        {[25, 50, 75, 100].map(milestone => (
          <Text
            key={milestone}
            style={[
              styles.milestoneText,
              percentage >= milestone && styles.milestoneActive,
            ]}
          >
            {milestone}%
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 20,
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: FONTS.semiBold,
  },
  sublabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
  percentageBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FONTS.bold,
  },
  trackContainer: {
    marginBottom: 8,
  },
  track: {
    height: 10,
    backgroundColor: COLORS.trackBg,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  milestones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  milestoneText: {
    fontSize: 10,
    color: COLORS.textTertiary,
    fontFamily: FONTS.regular,
  },
  milestoneActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default ProgressCard;