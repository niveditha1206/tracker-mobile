import { Pressable, StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

type Props = {
  /** `in` shows ↙ (money received), `out` shows ↗ (money spent). */
  direction: 'in' | 'out';
  name: string;
  meta: string;
  /** Already formatted, e.g. "+ ₹30,000". */
  amount: string;
  onPress?: () => void;
};

/** The design's "Aire / Transaction" row. */
export function TransactionRow({ direction, name, meta, amount, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <AireText size={23} weight="medium" color={Aire.blue} style={styles.glyph}>
        {direction === 'in' ? '↙' : '↗'}
      </AireText>
      <View style={styles.details}>
        <AireText size={14} weight="medium" numberOfLines={1}>
          {name}
        </AireText>
        <AireText size={11} color={Aire.muted} style={styles.meta} numberOfLines={1}>
          {meta}
        </AireText>
      </View>
      <AireText size={14} weight="medium">
        {amount}
      </AireText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Aire.surface,
    paddingHorizontal: 16,
    gap: 12,
  },
  pressed: { opacity: 0.7 },
  glyph: {
    width: 24,
    textAlign: 'center',
  },
  details: { flex: 1 },
  meta: { marginTop: 4 },
});
