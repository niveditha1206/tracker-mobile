import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { AireText } from "@/components/dashboard/aire-text";

import { styles } from "./style";

type Props = {
  title?: string;
  /** Number of placeholder rows. */
  rows?: number;
};

/**
 * The design's "Aire / Loading activity" card: placeholder bars standing in
 * for transaction rows (name, metadata, amount) while data loads.
 */
export function ActivitySkeleton({ title = "Your activity", rows = 3 }: Props) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion) return;
    opacity.value = withRepeat(
      withTiming(0.5, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion]);

  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Loading ${title.toLowerCase()}`}
      accessibilityState={{ busy: true }}
      style={styles.card}
    >
      <AireText size={18} weight="semibold">
        {title}
      </AireText>
      <Animated.View style={[styles.rows, pulse]}>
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
