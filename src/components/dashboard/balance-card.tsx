import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';
import { WalletIllustration } from './wallet-illustration';

export function BalanceCard({ amount }: { amount: string }) {
  return (
    <LinearGradient colors={[Aire.heroStart, Aire.heroEnd]} style={styles.card}>
      <AireText size={14} weight="semibold" color={Aire.blue}>
        Available balance
      </AireText>
      <AireText size={43} weight="medium" tracking={-0.86} style={styles.amount} numberOfLines={1}>
        {amount}
      </AireText>
      <AireText size={12} color={Aire.muted} style={styles.caption}>
        After expenses and savings
      </AireText>
      <View style={styles.divider} />
      <AireText size={11} weight="medium" color={Aire.blue} style={styles.tagline}>
        A little clarity. A lot more freedom.
      </AireText>
      <View style={styles.wallet}>
        <WalletIllustration />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    overflow: 'hidden',
    paddingHorizontal: 22,
    paddingTop: 23,
    paddingBottom: 16,
  },
  amount: { marginTop: 11 },
  caption: { marginTop: 13 },
  divider: {
    height: 1,
    backgroundColor: Aire.surface,
    marginTop: 18,
  },
  tagline: { marginTop: 17 },
  wallet: {
    position: 'absolute',
    top: 91,
    right: 14,
  },
});
