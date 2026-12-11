import { LinearGradient } from 'expo-linear-gradient';
import { Lightbulb } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  title: string;
  body?: string;
};

/** A soft blue card with one observation about the month. */
export function InsightCard({ title, body }: Props) {
  return (
    <LinearGradient colors={[Aire.heroStart, Aire.paleLavender]} style={styles.card}>
      <View style={styles.badge}>
        <Lightbulb size={20} color={Aire.blue} strokeWidth={1.8} />
      </View>
      <View style={styles.text}>
        <AireText size={13} weight="semibold">
          Smart Insight
        </AireText>
        <AireText size={11} style={styles.title}>
          {title}
        </AireText>
        {body != null && (
          <AireText size={11} color={Aire.muted} style={styles.body}>
            {body}
          </AireText>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 86,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 15,
    boxShadow: Aire.softShadow,
  },
  badge: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: Aire.ice,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
  title: { marginTop: 6 },
  body: { marginTop: 2 },
});
