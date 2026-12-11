import { Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
};

/** The design's "Aire / Button secondary": ice background, blue label. */
export function SecondaryButton({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <AireText size={14} weight="semibold" color={Aire.blue}>
        {label}
      </AireText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 26,
    backgroundColor: Aire.ice,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 6px 0px rgba(46, 89, 166, 0.11)',
  },
  pressed: { opacity: 0.7 },
});
