import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

export type ComparisonRow = {
  key: string;
  label: string;
  amount: number;
  color: string;
  /** Last month's amount; the grey bar and its caption hide when undefined. */
  previous?: number;
};

type Props = {
  rows: ComparisonRow[];
  /** Short name of last month for the captions, e.g. "Oct". */
  previousLabel: string;
};

// Geometry from the Figma "Monthly comparisons" card (node 8:752).
const BAR_HEIGHT = 7;
const PREVIOUS_HEIGHT = 5;
/** Anything above zero gets at least this much bar so it stays visible. */
const MIN_FRACTION = 0.02;

/**
 * This month's income, expenses and savings as bars on one shared scale, each
 * with last month's value as a thin grey bar beneath for comparison.
 */
export function ComparisonBars({ rows, previousLabel }: Props) {
  const max = Math.max(0, ...rows.flatMap((r) => [r.amount, r.previous ?? 0]));
  const width = (value: number) =>
    max > 0 && value > 0 ? `${Math.max(value / max, MIN_FRACTION) * 100}%` : '0%';

  return (
    <View style={styles.list}>
      {rows.map((r) => (
        <View
          key={r.key}
          accessible
          accessibilityLabel={`${r.label} ${formatINR(r.amount)}${
            r.previous != null ? `, ${previousLabel} ${formatINR(r.previous)}` : ''
          }`}>
          <View style={styles.top}>
            <AireText size={13} weight="medium">
              {r.label}
            </AireText>
            <AireText size={13} weight="medium">
              {formatINR(r.amount)}
            </AireText>
          </View>
          <View style={[styles.track, styles.current]}>
            <View
              style={[styles.fill, { width: width(r.amount), backgroundColor: r.color }]}
            />
          </View>
          {r.previous != null && (
            <>
              <View style={[styles.track, styles.previous]}>
                <View
                  style={[styles.fill, { width: width(r.previous), backgroundColor: Aire.silverSolid }]}
                />
              </View>
              <AireText size={9} color={Aire.muted} style={styles.caption}>
                {`${previousLabel} ${formatINR(r.previous)}`}
              </AireText>
            </>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 13 },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: { width: '100%' },
  current: { marginTop: 12, height: BAR_HEIGHT },
  previous: { marginTop: 6, height: PREVIOUS_HEIGHT },
  fill: { height: '100%', borderRadius: 3 },
  caption: { marginTop: 7 },
});
