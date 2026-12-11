import { LinearGradient } from 'expo-linear-gradient';
import { type ReactNode, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';
import { formatINR, formatINRCompact } from '@/lib/format';

export type CashflowPoint = {
  /** Unique per bar, e.g. "monthly-2026-11-01". */
  key: string;
  /** Axis label, e.g. "Nov", "16 Nov" or "Q3 '26". */
  label: string;
  income: number;
  outflow: number;
};

type Props = {
  /** Oldest first; the last one starts selected. */
  points: CashflowPoint[];
  /** Shown at the top right, e.g. the "6 months ⌄" dropdown. */
  action?: ReactNode;
};

// Geometry from the Figma "Cashflow trend" card (node 16:1746).
const INCOME_GRADIENT = [Aire.ice, Aire.heroEnd] as const;
const PLOT_HEIGHT = 103;
/** Room above the tallest bar for the value label. */
const LABEL_SPACE = 20;
/** Months with nothing recorded still get a stub so the row stays readable. */
const BAR_MIN_HEIGHT = 3;
/** The value label overlaps the top of its bar by this much. */
const LABEL_OVERLAP = 6;

/** Income and outflow side by side per period; tap one to see its income. */
export function CashflowTrend({ points, action }: Props) {
  const [selectedKey, setSelectedKey] = useState<string>();
  // Falls back to the latest when the selection scrolls out of range.
  const selected = points.some((p) => p.key === selectedKey) ? selectedKey : points.at(-1)?.key;
  const max = Math.max(0, ...points.flatMap((m) => [m.income, m.outflow]));
  const height = (value: number) =>
    max > 0 ? Math.max(BAR_MIN_HEIGHT, (value / max) * PLOT_HEIGHT) : BAR_MIN_HEIGHT;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <AireText size={16} weight="semibold">
          Cashflow Trend
        </AireText>
        {action}
      </View>
      <View style={styles.legend}>
        <LegendItem color={Aire.blue} label="Income" />
        <LegendItem color={Aire.paleLavender} label="Outflow" />
      </View>

      <View style={styles.plot}>
        <View style={styles.baseline} />
        {points.map((m) => {
          const isSelected = m.key === selected;
          const incomeHeight = height(m.income);
          return (
            <Pressable
              key={m.key}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`${m.label}: income ${formatINR(m.income)}, outflow ${formatINR(m.outflow)}`}
              onPress={() => setSelectedKey(m.key)}
              style={styles.column}>
              <View>
                <View style={styles.bars}>
                  {isSelected ? (
                    <View style={[styles.bar, styles.incomeBar, styles.selectedBar, { height: incomeHeight }]} />
                  ) : (
                    <LinearGradient
                      colors={INCOME_GRADIENT}
                      style={[styles.bar, styles.incomeBar, { height: incomeHeight }]}
                    />
                  )}
                  <View style={[styles.bar, styles.outflowBar, { height: height(m.outflow) }]} />
                  {isSelected && (
                    <View style={[styles.valueLabel, { bottom: incomeHeight - LABEL_OVERLAP }]}>
                      <AireText size={10} weight="semibold">
                        {formatINRCompact(m.income)}
                      </AireText>
                    </View>
                  )}
                </View>
                <AireText size={11} color={Aire.muted} style={styles.label}>
                  {m.label}
                </AireText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** Name first, then a small dot, as in the design. */
function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <AireText size={9} color={Aire.muted}>
        {label}
      </AireText>
      <View style={[styles.dot, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surface,
    boxShadow: Aire.softShadow,
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 13,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  legend: {
    marginTop: 9,
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: { width: 5, height: 5, borderRadius: 3 },
  plot: { flexDirection: 'row' },
  baseline: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: PLOT_HEIGHT + LABEL_SPACE,
    height: 1,
    backgroundColor: Aire.silverSolid,
  },
  column: {
    flex: 1,
    alignItems: 'center',
  },
  bars: {
    height: PLOT_HEIGHT + LABEL_SPACE,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 5,
  },
  // Rounded only at the data end; the baseline stays flat.
  bar: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  incomeBar: { width: 15 },
  selectedBar: { backgroundColor: Aire.blue },
  outflowBar: { width: 13, backgroundColor: Aire.paleLavender },
  valueLabel: {
    position: 'absolute',
    left: -9,
    minWidth: 56,
    height: 23,
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surface,
    boxShadow: '0px 2px 8px 0px rgba(102, 102, 153, 0.08)',
  },
  // Left-aligned under the bar pair, as in the design.
  label: { marginTop: 10 },
});
