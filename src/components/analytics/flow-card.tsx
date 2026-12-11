import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

const TONES = {
  in: {
    label: 'Total Inflow',
    gradient: [Aire.surface, Aire.mint],
    badge: Aire.mint,
    glyph: '↑',
    glyphColor: Aire.green,
    bordered: false,
  },
  out: {
    label: 'Total Outflow',
    gradient: [Aire.blush, Aire.blush],
    badge: Aire.blush,
    glyph: '↓',
    glyphColor: Aire.danger,
    bordered: true,
  },
} as const;

type Props = {
  direction: keyof typeof TONES;
  /** Already formatted, e.g. "₹1,80,000". */
  amount: string;
};

/** A small tile with the month's total money in or out. */
export function FlowCard({ direction, amount }: Props) {
  const { label, gradient, badge, glyph, glyphColor, bordered } = TONES[direction];
  return (
    <LinearGradient colors={gradient} style={[styles.card, bordered && styles.bordered]}>
      <View style={[styles.badge, { backgroundColor: badge }]}>
        <AireText size={25} weight="medium" color={glyphColor}>
          {glyph}
        </AireText>
      </View>
      <View style={styles.text}>
        <AireText size={11} weight="medium" numberOfLines={1}>
          {label}
        </AireText>
        <AireText
          size={16}
          weight="semibold"
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.amount}>
          {amount}
        </AireText>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 23,
    paddingHorizontal: 12,
    boxShadow: Aire.softShadow,
  },
  // The border sits inside the 72px height, so the badge stays put.
  bordered: { borderWidth: 1, borderColor: Aire.surface, paddingHorizontal: 11 },
  badge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
  amount: { marginTop: 6 },
});
