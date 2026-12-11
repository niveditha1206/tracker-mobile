import { StyleSheet, View } from 'react-native';

export type CategorySegment = {
  key: string;
  amount: number;
  color: string;
};

type Props = {
  /** Drawn left to right, each as wide as its share of the total. */
  segments: CategorySegment[];
};

/** A thin stacked bar showing how the month's spending splits by category. */
export function CategoryBar({ segments }: Props) {
  const visible = segments.filter((s) => s.amount > 0);
  if (visible.length === 0) return null;

  return (
    <View style={styles.bar}>
      {visible.map((s) => (
        <View key={s.key} style={[styles.segment, { flex: s.amount, backgroundColor: s.color }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    gap: 3,
  },
  segment: {
    height: 5,
    borderRadius: 3,
  },
});
