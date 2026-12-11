import { ArrowUpRight, ChevronRight } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  label: string;
  /** Small grey line under the label, e.g. "2 active · 1 inactive". */
  meta?: string;
  /** Current value on the right, e.g. "INR ₹". */
  value?: string;
  /** `chevron` opens another screen; `external` leaves the settings flow (reports, profile). */
  trailing?: 'chevron' | 'external';
  /** Row height without a meta line; rows with one are 68 tall. */
  height?: number;
  onPress?: () => void;
};

/** One row of a settings card. */
export function SettingsRow({ label, meta, value, trailing = 'chevron', height = 62, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[label, value, meta].filter(Boolean).join(', ')}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { minHeight: meta != null ? 68 : height },
        pressed && styles.pressed,
      ]}>
      <View style={styles.text}>
        {/* Preference rows (with a value) use a regular label, as in the design. */}
        <AireText size={13} weight={value != null ? 'regular' : 'medium'} numberOfLines={1}>
          {label}
        </AireText>
        {meta != null && (
          <AireText size={11} color={Aire.muted} numberOfLines={1} style={styles.meta}>
            {meta}
          </AireText>
        )}
      </View>
      {value != null && (
        <AireText size={12} color={Aire.muted} numberOfLines={1}>
          {value}
        </AireText>
      )}
      {trailing === 'external' ? (
        <ArrowUpRight size={18} color={Aire.blue} strokeWidth={1.8} />
      ) : (
        <ChevronRight size={16} color={Aire.muted} strokeWidth={1.8} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  pressed: { opacity: 0.7 },
  text: { flex: 1 },
  meta: { marginTop: 6 },
});
