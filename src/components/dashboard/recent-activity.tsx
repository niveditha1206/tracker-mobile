import { StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';
import { formatINR } from '@/lib/format';

import { SectionHeader } from './section-header';
import { TransactionRow } from './transaction-row';

export type Activity = {
  id: string;
  name: string;
  meta: string;
  amount: number;
  type: 'income' | 'expense';
};

type Props = {
  items: Activity[];
  onSeeAll?: () => void;
  onPressItem?: (item: Activity) => void;
};

export function RecentActivity({ items, onSeeAll, onPressItem }: Props) {
  return (
    <View>
      <SectionHeader title="Recent activity" action="See all" onPressAction={onSeeAll} />

      <View style={styles.card}>
        {items.map((item) => {
          const isIncome = item.type === 'income';
          return (
            <TransactionRow
              key={item.id}
              direction={isIncome ? 'in' : 'out'}
              name={item.name}
              meta={item.meta}
              amount={`${isIncome ? '+' : '−'} ${formatINR(item.amount)}`}
              onPress={() => onPressItem?.(item)}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    overflow: 'hidden',
  },
});
