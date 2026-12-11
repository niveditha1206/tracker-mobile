import { Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

/** The design's colour swatches for sources and categories, in order. */
export const SWATCH_COLORS = [
  { key: 'blue', label: 'Blue', color: Aire.blue },
  { key: 'green', label: 'Green', color: Aire.green },
  { key: 'coral', label: 'Coral', color: Aire.coral },
  { key: 'lavender', label: 'Lavender', color: Aire.lavender },
  { key: 'silver', label: 'Silver', color: Aire.silverSolid },
] as const;

export type SwatchColor = (typeof SWATCH_COLORS)[number]['key'];

type Props = {
  value: SwatchColor;
  onChange: (value: SwatchColor) => void;
};

/** A row of round colour swatches; the chosen one shows a tick. */
export function ColorSwatches({ value, onChange }: Props) {
  return (
    <View accessibilityRole="radiogroup" style={styles.row}>
      {SWATCH_COLORS.map((option) => {
        const selected = option.key === value;
        return (
          <Pressable
            key={option.key}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: selected }}
            hitSlop={4}
            onPress={() => onChange(option.key)}
            style={({ pressed }) => [
              styles.swatch,
              { backgroundColor: option.color },
              pressed && styles.pressed,
            ]}>
            {selected && (
              <AireText
                size={18}
                weight="semibold"
                // White is unreadable on the light silver swatch.
                color={option.key === 'silver' ? Aire.text : Aire.surface}>
                ✓
              </AireText>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 18,
  },
  swatch: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
