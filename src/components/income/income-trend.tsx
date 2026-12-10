import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

export type MonthlyIncome = {
  /** "YYYY-MM" */
  key: string;
  /** Short month name, e.g. "Nov". */
  label: string;
  amount: number;
  /** The selected month is drawn in green. */
  isCurrent: boolean;
};

type Props = {
  title: string;
  months: MonthlyIncome[];
};

const BAR_MAX_HEIGHT = 65;
/** Months with no income still get a stub so the row of bars stays readable. */
const BAR_MIN_HEIGHT = 4;
const BAR_WIDTH = 26;
/** The design's gap between bars; narrower screens get less. */
const BAR_GAP = 25;
const BARS_PADDING_LEFT = 6;

export function IncomeTrend({ title, months }: Props) {
  const max = Math.max(0, ...months.map((m) => m.amount));
  const summary = months.map((m) => `${m.label} ${formatINR(m.amount)}`).join(', ');
  // Bars spread evenly up to the design's spacing, and squeeze together on
  // narrow screens instead of running past the card's edge.
  const barsMaxWidth =
    BARS_PADDING_LEFT + months.length * BAR_WIDTH + Math.max(months.length - 1, 0) * BAR_GAP;

  return (
    <View style={styles.card}>
      <AireText size={15} weight="semibold">
        {title}
      </AireText>
      <View
        style={[styles.bars, { maxWidth: barsMaxWidth }]}
        accessible
        accessibilityLabel={`Monthly income: ${summary}`}>
        {months.map((m) => (
          <View key={m.key} style={styles.column}>
            <View style={styles.track}>
              <View
                style={[
                  styles.bar,
                  {
                    height:
                      max > 0
                        ? Math.max(BAR_MIN_HEIGHT, (m.amount / max) * BAR_MAX_HEIGHT)
                        : BAR_MIN_HEIGHT,
                    backgroundColor: m.isCurrent ? Aire.green : Aire.ice,
                  },
                ]}
              />
            </View>
            <AireText size={10} color={Aire.muted} style={styles.label}>
              {m.label}
            </AireText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    overflow: 'hidden',
    paddingTop: 15,
    paddingBottom: 17,
    paddingHorizontal: 16,
  },
  bars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    paddingLeft: BARS_PADDING_LEFT,
  },
  column: { width: BAR_WIDTH },
  track: {
    height: BAR_MAX_HEIGHT,
    justifyContent: 'flex-end',
  },
  bar: {
    width: BAR_WIDTH,
    borderRadius: 5,
  },
  label: {
    marginTop: 14,
    marginLeft: 1,
  },
});
