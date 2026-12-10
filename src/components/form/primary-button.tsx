import { Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
};

/** The design's "Aire / Button primary". */
export function PrimaryButton({ label, onPress, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || disabled) && styles.dimmed]}>
      <AireText size={14} weight="semibold" color={Aire.surface}>
        {label}
      </AireText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 26,
    backgroundColor: Aire.blue,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 6px 0px rgba(46, 89, 166, 0.11)',
  },
  dimmed: { opacity: 0.7 },
});
