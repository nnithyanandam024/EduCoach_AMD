import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * SvgPlaceholder — Explicit placeholder for SVG assets.
 * Replace this component with actual SVG imports when assets are available.
 * Usage: <SvgPlaceholder name="brain-icon" width={48} height={48} />
 */
const SvgPlaceholder = ({
  name = 'icon',
  width = 40,
  height = 40,
  color = '#6C63FF',
  backgroundColor = '#EEF2FF',
  style,
}) => {
  const initials = name
    .split('-')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <View
      style={[
        styles.container,
        { width, height, backgroundColor, borderRadius: width * 0.25 },
        style,
      ]}
    >
      <Text style={[styles.label, { color, fontSize: Math.max(8, width * 0.28) }]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default SvgPlaceholder;