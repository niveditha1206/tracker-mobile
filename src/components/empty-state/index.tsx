import { Pressable, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { styles } from './style';

type Props = {
  /** e.g. "+ Add an expense". */
  actionLabel: string;
  onAction: () => void;
  title?: string;
  message?: string;
};

/** The design's "Aire / Empty activity": shown where a list has nothing in it yet. */
export function EmptyState({
  actionLabel,
  onAction,
  title = 'Your first step starts here.',
  message = 'Add a transaction to start seeing your money more clearly.',
}: Props) {
  return (
    <View style={styles.card}>
      <AireText size={22} weight="semibold" accessibilityRole="header">
        {title}
      </AireText>
      <AireText size={13} color={Aire.muted} style={styles.message}>
        {message}
      </AireText>
      <Pressable
        accessibilityRole="button"
        onPress={onAction}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <AireText size={13} weight="semibold" color={Aire.surface}>
          {actionLabel}
        </AireText>
      </Pressable>
    </View>
  );
}
