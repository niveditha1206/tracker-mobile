import { Pressable, StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

export type QuickAction = 'expense' | 'income' | 'savings';

const ACTIONS: { key: QuickAction; glyph: string; label: string }[] = [
  { key: 'expense', glyph: '↗', label: 'Expense' },
  { key: 'income', glyph: '↙', label: 'Income' },
  { key: 'savings', glyph: '+', label: 'Savings' },
];

export function QuickActions({ onPress }: { onPress?: (action: QuickAction) => void }) {
  return (
    <View style={styles.row}>
      {ACTIONS.map(({ key, glyph, label }) => (
        <Pressable
          key={key}
          accessibilityRole="button"
          accessibilityLabel={`Add ${label.toLowerCase()}`}
          onPress={() => onPress?.(key)}
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
          <AireText size={21} weight="medium" color={Aire.blue}>
            {glyph}
          </AireText>
          <AireText size={11} weight="medium">
            {label}
          </AireText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  tile: {
    flex: 1,
    height: 66,
    borderRadius: 22,
    backgroundColor: Aire.surface,
    paddingVertical: 10,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  pressed: { opacity: 0.7 },
});
