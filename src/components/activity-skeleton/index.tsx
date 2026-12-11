import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AireText } from '@/components/dashboard/aire-text';

import { styles } from './style';

type Props = {
  /** Heading inside the card, e.g. "Your activity"; left out when the screen already has one. */
  title?: string;
  rows?: number;
  /** Read out instead of the grey bars, e.g. "Loading income sources". */
  accessibilityLabel?: string;
};

/** The design's "Aire / Loading activity": grey placeholder rows while a list loads. */
export function ActivitySkeleton({
  title,
  rows = 3,
  accessibilityLabel = 'Loading',
}: Props) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);
  useEffect(() => {
    if (reduceMotion) return;
    opacity.set(withRepeat(withTiming(0.5, { duration: 700 }), -1, true));
  }, [opacity, reduceMotion]);
  const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={[styles.card, title == null && styles.cardUntitled]}>
      {title != null && (
        <AireText size={18} weight="semibold">
          {title}
        </AireText>
      )}
      <Animated.View style={[styles.rows, title != null && styles.rowsTitled, pulse]}>
        {Array.from({ length: rows }, (_, i) => (
          <View key={i} style={styles.row}>
            <View style={styles.details}>
              <View style={styles.name} />
              <View style={styles.meta} />
            </View>
            <View style={styles.amount} />
          </View>
        ))}
      </Animated.View>
    </View>
  );
}
