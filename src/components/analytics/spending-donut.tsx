import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

export type BreakdownItem = {
  key: string;
  name: string;
  amount: number;
  color: string;
};

type Props = {
  /** Largest first; the first item is named in the middle of the ring. */
  items: BreakdownItem[];
};

// Geometry from the Figma "Spending breakdown" card (node 16:1774).
const SIZE = 100;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
/** Surface-coloured gap between segments, in px along the ring. */
const GAP = 2;

/** A ring of spending by category, with a legend of names and amounts beside it. */
export function SpendingDonut({ items }: Props) {
  const visible = items.filter((i) => i.amount > 0);
  const total = visible.reduce((sum, i) => sum + i.amount, 0);
  if (total <= 0) return null;

  const gap = visible.length > 1 ? GAP : 0;
  const arcs: { key: string; color: string; dash: number; offset: number }[] = [];
  let offset = 0;
  for (const item of visible) {
    const length = (item.amount / total) * CIRCUMFERENCE;
    arcs.push({ key: item.key, color: item.color, dash: Math.max(length - gap, 0.1), offset });
    offset += length;
  }
  const top = visible[0];

  return (
    <View style={styles.row}>
      <View
        style={styles.ring}
        accessible
        accessibilityLabel={`Spending by category: ${visible
          .map((i) => `${i.name} ${formatINR(i.amount)}`)
          .join(', ')}`}>
        <Svg width={SIZE} height={SIZE}>
          {arcs.map((a) => (
            <Circle
              key={a.key}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke={a.color}
              strokeWidth={STROKE}
              strokeDasharray={`${a.dash} ${CIRCUMFERENCE - a.dash}`}
              strokeDashoffset={-a.offset}
              // Start at 12 o'clock and run clockwise.
              transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            />
          ))}
        </Svg>
        <View style={styles.center} pointerEvents="none">
          <AireText size={18} weight="semibold" tracking={-0.36}>
            {`${((top.amount / total) * 100).toFixed(1)}%`}
          </AireText>
          <AireText size={9} color={Aire.muted} numberOfLines={1}>
            {top.name}
          </AireText>
        </View>
      </View>

      <View style={styles.legend} importantForAccessibility="no-hide-descendants">
        {visible.map((i) => (
          <View key={i.key} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: i.color }]} />
            <AireText size={11.5} numberOfLines={1} style={styles.name}>
              {i.name}
            </AireText>
            <AireText size={11.5} weight="medium">
              {formatINR(i.amount)}
            </AireText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  ring: { width: SIZE, height: SIZE },
  center: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: STROKE + 3,
  },
  legend: { flex: 1, gap: 8 },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  name: { flex: 1 },
});
