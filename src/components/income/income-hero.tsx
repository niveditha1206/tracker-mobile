import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  /** Already formatted, e.g. "₹1,80,000". */
  amount: string;
  /** e.g. "↑ 9.1% from October"; hidden when there's nothing to compare with. */
  comparison?: string;
  onAddIncome?: () => void;
};

export function IncomeHero({ amount, comparison, onAddIncome }: Props) {
  return (
    <LinearGradient colors={[Aire.heroStart, Aire.heroEnd]} style={styles.card}>
      <AireText size={12} color={Aire.muted}>
        Earned this month
      </AireText>
      <AireText
        size={35}
        weight="medium"
        tracking={-0.7}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.amount}>
        {amount}
      </AireText>
      {comparison != null && (
        <AireText size={11} color={Aire.muted} style={styles.comparison}>
          {comparison}
        </AireText>
      )}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add income"
        onPress={onAddIncome}
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}>
        <AireText size={27} color={Aire.surface}>
          +
        </AireText>
      </Pressable>
    </LinearGradient>
  );
}

const PADDING_X = 20;
const ADD_SIZE = 46;
const ADD_RIGHT = 17;

const styles = StyleSheet.create({
  card: {
    minHeight: 140,
    borderRadius: 28,
    paddingHorizontal: PADDING_X,
    paddingTop: 17,
    paddingBottom: 17,
    boxShadow: Aire.heroShadow,
  },
  // Keep long amounts clear of the add button that sits beside them.
  amount: { marginTop: 6, marginRight: ADD_RIGHT + ADD_SIZE - PADDING_X + 8 },
  comparison: { marginTop: 22 },
  add: {
    position: 'absolute',
    top: 11,
    right: ADD_RIGHT,
    width: ADD_SIZE,
    height: ADD_SIZE,
    borderRadius: 17,
    backgroundColor: Aire.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
