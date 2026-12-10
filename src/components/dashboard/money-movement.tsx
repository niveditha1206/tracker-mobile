import { StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

type Props = {
  income: string;
  expenses: string;
  saved: string;
};

export function MoneyMovement({ income, expenses, saved }: Props) {
  const items = [
    { label: 'Income', value: income, accent: Aire.green },
    { label: 'Expenses', value: expenses, accent: Aire.coral },
    { label: 'Saved', value: saved, accent: Aire.lavender },
  ];

  return (
    <View style={styles.row}>
      {items.map(({ label, value, accent }) => (
        <View key={label} style={styles.item}>
          <AireText size={11} color={Aire.muted}>
            {label}
          </AireText>
          <AireText size={18} weight="semibold" style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
            {value}
          </AireText>
          <View style={[styles.accent, { backgroundColor: accent }]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  item: { flex: 1 },
  value: { marginTop: 10 },
  accent: {
    width: 26,
    height: 3,
    borderRadius: 2,
    marginTop: 12,
  },
});
