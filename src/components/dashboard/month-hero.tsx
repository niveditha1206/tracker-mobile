import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

type Props = {
  /** e.g. "Earned this month" or "Spent this month". */
  label: string;
  /** Already formatted, e.g. "₹1,80,000". */
  amount: string;
  /** e.g. "↑ 9.1% from October"; hidden when there's nothing to compare with. */
  comparison?: string;
  /** Accessibility label of the + button, e.g. "Add income". */
  addLabel: string;
  onAdd?: () => void;
  /**
   * `earned` (Income, Figma 16:1876): grey label, 35px amount.
   * `spent` (Expenses, Figma 16:1874): blue label, 40px amount, tighter spacing.
   */
  variant?: 'earned' | 'spent';
};

/** The month's headline total with a + button, used by the income and expenses tabs. */
export function MonthHero({ label, amount, comparison, addLabel, onAdd, variant = 'earned' }: Props) {
  const spent = variant === 'spent';
  return (
    <LinearGradient
      colors={[Aire.heroStart, Aire.heroEnd]}
      style={[styles.card, spent && styles.cardSpent]}>
      <AireText
        size={12}
        weight={spent ? 'medium' : 'regular'}
        color={spent ? Aire.blue : Aire.muted}>
        {label}
      </AireText>
      <AireText
        size={spent ? 40 : 35}
        weight="medium"
        tracking={spent ? -0.8 : -0.7}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.amount}>
        {amount}
      </AireText>
      {comparison != null && (
        <AireText
          size={11}
          color={Aire.muted}
          style={[styles.comparison, spent && styles.comparisonSpent]}>
          {comparison}
        </AireText>
      )}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={addLabel}
        onPress={onAdd}
        style={({ pressed }) => [styles.add, spent && styles.addSpent, pressed && styles.pressed]}>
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
  cardSpent: { paddingTop: 13 },
  // Keep long amounts clear of the add button that sits beside them.
  amount: { marginTop: 6, marginRight: ADD_RIGHT + ADD_SIZE - PADDING_X + 8 },
  comparison: { marginTop: 22 },
  comparisonSpent: { marginTop: 12 },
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
  addSpent: { top: 12 },
  pressed: { opacity: 0.7 },
});
