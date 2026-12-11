import { Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

type Props = {
  name: string;
  saved: number;
  target: number;
  /** 0–1. */
  progress: number;
  /** Opens the goal to edit it. */
  onPress?: () => void;
};

/** One savings goal: name, percentage, "₹1,85,000 of ₹3,00,000" and a progress bar. */
export function GoalProgressRow({ name, saved, target, progress, onPress }: Props) {
  const percent = Math.round(progress * 100);
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${name}: ${formatINR(saved)} of ${formatINR(target)}, ${percent}%`}
      accessibilityHint={onPress ? 'Edit this goal' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}>
      <View style={styles.top}>
        <AireText size={14} weight="medium" numberOfLines={1} style={styles.name}>
          {name}
        </AireText>
        <AireText size={11} color={Aire.muted}>
          {`${percent}%`}
        </AireText>
      </View>
      <AireText size={11} color={Aire.muted} style={styles.amounts}>
        {`${formatINR(saved)} of ${formatINR(target)}`}
      </AireText>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  name: { flex: 1 },
  amounts: { marginTop: 9 },
  track: {
    marginTop: 19,
    height: 5,
    borderRadius: 3,
    backgroundColor: Aire.bg,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Aire.lavender,
  },
});
