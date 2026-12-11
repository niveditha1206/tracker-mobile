import { Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props<T extends string> = {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /**
   * `filled`: white track, blue selected pill (Analytics periods).
   * `subtle`: grey track, white selected pill (Settings appearance).
   */
  variant?: 'filled' | 'subtle';
};

/** A pill-shaped row of mutually exclusive options. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  variant = 'filled',
}: Props<T>) {
  const filled = variant === 'filled';
  return (
    <View style={[styles.track, filled ? styles.trackFilled : styles.trackSubtle]} accessibilityRole="tablist">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(o.value)}
            style={({ pressed }) => [
              styles.option,
              filled ? styles.optionFilled : styles.optionSubtle,
              selected && (filled ? styles.selectedFilled : styles.selectedSubtle),
              pressed && !selected && styles.pressed,
            ]}>
            <AireText
              size={filled ? 11 : 12}
              weight={selected ? (filled ? 'medium' : 'semibold') : 'regular'}
              color={selected ? (filled ? Aire.surface : Aire.text) : Aire.muted}
              numberOfLines={1}>
              {o.label}
            </AireText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row' },
  // 35 tall overall; the selected pill covers the border.
  trackFilled: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Aire.silverSolid,
    backgroundColor: Aire.surface,
  },
  // Figma 8:802: 53 tall overall.
  trackSubtle: { padding: 4, gap: 2, borderRadius: 22, backgroundColor: Aire.silverSolid },
  option: {
    flex: 1,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedFilled: {
    height: 35,
    marginVertical: -1,
    borderRadius: 18,
    backgroundColor: Aire.blue,
    boxShadow: Aire.softShadow,
  },
  optionFilled: { height: 33 },
  optionSubtle: { height: 45, borderRadius: 19 },
  selectedSubtle: { backgroundColor: Aire.surface },
  pressed: { opacity: 0.7 },
});
