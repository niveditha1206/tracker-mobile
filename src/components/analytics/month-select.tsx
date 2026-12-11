import { MenuView } from '@expo/ui/community/menu';
import { ChevronDown } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

type Props = {
  /** Latest first, e.g. [{ value: "2026-11", label: "November 2026" }, …]. */
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

/** A white card showing the chosen month; tapping it opens a native menu of months. */
export function MonthSelect({ options, value, onChange }: Props) {
  const selected = options.find((o) => o.value === value);
  return (
    <MenuView
      actions={options.map((o) => ({
        id: o.value,
        title: o.label,
        state: o.value === value ? 'on' : 'off',
      }))}
      onPressAction={({ nativeEvent }) => onChange(nativeEvent.event)}>
      {/* MenuView handles the tap itself, so the trigger is a plain View. */}
      <View
        accessible
        accessibilityRole="button"
        accessibilityLabel={`Month: ${selected?.label ?? 'Select'}`}
        accessibilityHint="Choose another month"
        style={styles.box}>
        <AireText size={15} weight="medium" numberOfLines={1}>
          {selected?.label ?? 'Select a month'}
        </AireText>
        <ChevronDown size={16} color={Aire.muted} strokeWidth={1.8} />
      </View>
    </MenuView>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: Aire.surface,
  },
});
