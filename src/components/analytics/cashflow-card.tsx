import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { WalletIllustration } from '@/components/dashboard/wallet-illustration';
import { Aire } from '@/constants/theme';

type Props = {
  /** Already formatted, e.g. "₹1,14,600". */
  amount: string;
  /** Change from the previous period; the badge is hidden when undefined. */
  change?: { percent: number; rising: boolean };
  /** What it's compared with, e.g. "vs October" or "16–22 Nov • vs prior week". */
  comparison: string;
};

const PADDING_X = 20;
const COMPACT_BELOW = 480;

/**
 * Wide cards follow the Figma "Net cashflow hero" (node 16:1892, 616 × 190);
 * phone-width cards follow the mobile frame's version (node 16:1729, 342 × 158).
 */
const LAYOUTS = {
  wide: { title: 18, amount: 46, walletWidth: 128, walletRight: 18, walletTop: 40 },
  compact: { title: 16, amount: 36, walletWidth: 99, walletRight: 7, walletTop: 43 },
} as const;
const BADGE_TEXT_LEFT = 11;
/** The comparison starts 77px into the badge. */
const BADGE_SECOND_LEFT = 77;

/** The Analytics headline card: the period's net cashflow and how it moved. */
export function CashflowCard({ amount, change, comparison }: Props) {
  const [cardWidth, setCardWidth] = useState<number>();
  const compact = cardWidth == null || cardWidth < COMPACT_BELOW;
  const layout = compact ? LAYOUTS.compact : LAYOUTS.wide;

  return (
    <LinearGradient
      colors={[Aire.heroStart, Aire.heroEnd]}
      onLayout={(e) => setCardWidth(e.nativeEvent.layout.width)}
      style={[styles.card, compact ? styles.cardCompact : styles.cardWide]}>
      <AireText size={layout.title} weight="semibold" color={Aire.blue}>
        Net Cashflow
      </AireText>
      <AireText
        size={layout.amount}
        weight="semibold"
        numberOfLines={1}
        adjustsFontSizeToFit
        // Keep long amounts clear of the wallet beside them.
        style={[
          styles.amount,
          { marginRight: layout.walletWidth + layout.walletRight - PADDING_X + 8 },
        ]}>
        {amount}
      </AireText>
      {change != null && (
        <View style={[styles.badge, compact ? styles.badgeCompact : styles.badgeWide]}>
          <AireText
            size={12}
            weight="semibold"
            color={change.rising ? Aire.green : Aire.danger}
            style={styles.badgeChange}>
            {`${change.rising ? '↑' : '↓'} ${change.percent.toFixed(1)}%`}
          </AireText>
          <AireText size={11} color={Aire.muted} numberOfLines={1} style={styles.badgeComparison}>
            {comparison}
          </AireText>
        </View>
      )}
      <View style={[styles.wallet, { top: layout.walletTop, right: layout.walletRight }]}>
        <WalletIllustration width={layout.walletWidth} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 29,
    overflow: 'hidden',
    paddingHorizontal: PADDING_X,
    boxShadow: Aire.softShadow,
  },
  // AireText uses a 1.35 line height (the design's is 1.3), so these gaps are
  // trimmed to land the amount and badge where Figma has them.
  cardWide: { minHeight: 190, paddingTop: 22, paddingBottom: 23 },
  cardCompact: { minHeight: 158, paddingTop: 19, paddingBottom: 16 },
  amount: { marginTop: 10 },
  badgeWide: { marginTop: 22 },
  badgeCompact: { marginTop: 15 },
  badge: {
    alignSelf: 'flex-start',
    minWidth: 196,
    height: 27,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: BADGE_TEXT_LEFT,
    paddingRight: BADGE_TEXT_LEFT,
    borderRadius: 14,
    backgroundColor: Aire.surface,
  },
  badgeChange: { minWidth: BADGE_SECOND_LEFT - BADGE_TEXT_LEFT },
  badgeComparison: { flexShrink: 1 },
  wallet: { position: 'absolute' },
});
