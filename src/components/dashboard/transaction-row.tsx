import { Pressable, StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

const GLYPHS = { in: '↙', out: '↗', save: '+' } as const;

type Props = {
  /** `in` shows ↙ (money received), `out` shows ↗ (money spent), `save` shows + (money set aside). */
  direction: keyof typeof GLYPHS;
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
        {GLYPHS[direction]}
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
    paddingHorizontal: 12,
    gap: 12,
  },
  pressed: { opacity: 0.7 },
  // 28 wide so the name starts 52 from the row's edge, as in the design.
  glyph: { width: 28 },
  details: { flex: 1 },
  meta: { marginTop: 7 },
});
