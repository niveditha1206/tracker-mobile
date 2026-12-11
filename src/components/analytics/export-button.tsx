import { ArrowDown } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  /** e.g. "PDF". */
  format: string;
  /** `primary` is filled blue; `secondary` is white with blue text. */
  variant?: 'primary' | 'secondary';
  onPress?: () => void;
  disabled?: boolean;
};

/** A "↓ PDF" style download button. */
export function ExportButton({ format, variant = 'primary', onPress, disabled }: Props) {
  const primary = variant === 'primary';
  const color = primary ? Aire.surface : Aire.blue;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Export ${format}`}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        (pressed || disabled) && styles.dimmed,
      ]}>
      <ArrowDown size={15} color={color} strokeWidth={2} />
      <AireText size={14} weight="semibold" color={color}>
        {format}
      </AireText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 52,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  primary: { backgroundColor: Aire.blue },
  secondary: { backgroundColor: Aire.surface },
  dimmed: { opacity: 0.7 },
});
