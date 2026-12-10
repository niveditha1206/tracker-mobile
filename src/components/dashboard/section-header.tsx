import { Pressable, StyleSheet, View } from 'react-native';

import { Aire } from '@/constants/theme';

import { AireText } from './aire-text';

type Props = {
  title: string;
  /** Small label on the right, e.g. "See all". */
  action?: string;
  /** `link` is blue (navigates); `muted` is grey (a filter, e.g. "All dates ⌄"). */
  actionTone?: 'link' | 'muted';
  onPressAction?: () => void;
};

export function SectionHeader({ title, action, actionTone = 'link', onPressAction }: Props) {
  const isLink = actionTone === 'link';
  return (
    <View style={styles.header}>
      <AireText size={18} weight="semibold">
        {title}
      </AireText>
      {action != null && (
        <Pressable
          accessibilityRole="button"
          onPress={onPressAction}
          hitSlop={8}
          style={styles.action}>
          <AireText
            size={11}
            weight={isLink ? 'medium' : 'regular'}
            color={isLink ? Aire.blue : Aire.muted}>
            {action}
          </AireText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  action: {
    paddingVertical: 4,
  },
});
