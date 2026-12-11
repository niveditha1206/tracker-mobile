import { Pressable, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { styles } from './style';

type Props = {
  onClear: () => void;
};

/** The design's "Aire / No search results": a search or filter matched nothing. */
export function NoResults({ onClear }: Props) {
  return (
    <View style={styles.card} accessibilityLiveRegion="polite">
      <AireText size={21} weight="semibold" accessibilityRole="header">
        Nothing here, just yet.
      </AireText>
      <AireText size={12} color={Aire.muted} style={styles.message}>
        Try another name or clear your filters.
      </AireText>
      <Pressable
        accessibilityRole="button"
        hitSlop={12}
        onPress={onClear}
        style={({ pressed }) => [styles.clear, pressed && styles.pressed]}>
        <AireText size={13} weight="semibold" color={Aire.blue}>
          Clear filters
        </AireText>
      </Pressable>
    </View>
  );
}
