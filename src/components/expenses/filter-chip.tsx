import { Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

/** A pill-shaped filter toggle; dark when selected. */
export function FilterChip({ label, selected = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}>
      <AireText size={11} weight="medium" color={selected ? Aire.surface : Aire.muted}>
        {label}
      </AireText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 36,
    borderRadius: 18,
    paddingHorizontal: 16,
    backgroundColor: Aire.surface,
    justifyContent: 'center',
  },
  selected: { backgroundColor: Aire.text },
  pressed: { opacity: 0.7 },
});
