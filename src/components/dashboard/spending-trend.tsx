import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';

import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

import { AireText } from './aire-text';

export type DailySpend = { day: number; amount: number };

// Chart geometry from the Figma card (coordinates inside the card's border).
const CARD_HEIGHT = 196;
const PLOT_TOP = 76;
const PLOT_HEIGHT = 49.17;
const CARD_PADDING = 18;
const PLOT_LEFT = 30;
const PLOT_RIGHT = 30;
const GUIDE_TOPS = [87, 117, 147];
const LABEL_TOP = 165;
const LABEL_WIDTH = 24;

export function SpendingTrend({ data }: { data: DailySpend[] }) {
  const [width, setWidth] = useState(0);

  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const amounts = data.map((d) => d.amount);
  const max = Math.max(...amounts);
  const min = Math.min(...amounts);
  const range = max - min;

  const step = data.length > 1 ? (width - PLOT_LEFT - PLOT_RIGHT) / (data.length - 1) : 0;
  const xs = data.map((_, i) => PLOT_LEFT + i * step);
  const points = data
    .map((d, i) => {
      const ratio = range === 0 ? 0.5 : (max - d.amount) / range;
      return `${xs[i]},${PLOT_TOP + ratio * PLOT_HEIGHT}`;
    })
    .join(' ');

  return (
    <View style={styles.card} onLayout={(e) => setWidth(e.nativeEvent.layout.width - 2)}>
      <AireText size={16} weight="semibold" style={styles.title}>
        Your spending rhythm
      </AireText>
      <AireText size={9} weight="medium" color={Aire.muted} style={styles.subtitle}>
        LAST {data.length} DAYS
      </AireText>
      <AireText size={13} weight="medium" style={styles.total}>
        {formatINR(total)}
      </AireText>

      {GUIDE_TOPS.map((top) => (
        <View key={top} style={[styles.guide, { top }]} />
      ))}

      {width > 0 && (
        <>
          <Svg width={width} height={CARD_HEIGHT - 2} style={StyleSheet.absoluteFill} pointerEvents="none">
            <Polyline points={points} fill="none" stroke={Aire.blue} strokeWidth={2.3} />
          </Svg>
          {data.map((d, i) => (
            <AireText
              key={d.day}
              size={10}
              color={Aire.muted}
              style={[styles.dayLabel, { left: xs[i] - LABEL_WIDTH / 2 }]}>
              {d.day}
            </AireText>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: CARD_HEIGHT,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
  },
  title: { position: 'absolute', left: CARD_PADDING, top: 17 },
  subtitle: { position: 'absolute', left: CARD_PADDING, top: 46 },
  // Vertically centred on the title's line (top 17, line height 22).
  total: { position: 'absolute', right: CARD_PADDING, top: 19 },
  guide: {
    position: 'absolute',
    left: CARD_PADDING,
    right: CARD_PADDING,
    height: 1,
    backgroundColor: Aire.bg,
  },
  dayLabel: {
    position: 'absolute',
    top: LABEL_TOP,
    width: LABEL_WIDTH,
    textAlign: 'center',
  },
});
