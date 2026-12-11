import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  /** Already formatted, e.g. "₹2,45,000". */
  amount: string;
  /** e.g. "₹30,000 added in November". */
  added: string;
};

/** The Savings tab's headline card: everything set aside so far. */
export function SavingsHero({ amount, added }: Props) {
  return (
    <LinearGradient
      colors={[Aire.heroStart, Aire.heroEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.card}>
      <AireText size={10} weight="semibold" color={Aire.muted}>
        TOTAL SET ASIDE
      </AireText>
      <AireText
        size={43}
        weight="medium"
        tracking={-0.86}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.amount}>
        {amount}
      </AireText>
      <AireText size={12} color={Aire.muted} style={styles.added}>
        {added}
      </AireText>
      <View style={styles.rule} />
      <AireText size={10} color={Aire.muted} style={styles.footnote}>
        Manual entries. No automatic transfers.
      </AireText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 12,
    boxShadow: Aire.heroShadow,
  },
  amount: { marginTop: 18 },
  added: { marginTop: 7 },
  rule: { height: 1, marginTop: 20, backgroundColor: Aire.silverSolid },
  footnote: { marginTop: 19 },
});
