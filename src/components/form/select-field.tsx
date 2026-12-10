import { MenuView } from '@expo/ui/community/menu';
import { View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { Field, fieldStyles } from './field';

export type SelectOption = { value: string; label: string };

type Props = {
  label: string;
  options: SelectOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
};

/** A field that opens a native menu of options. */
export function SelectField({ label, options, value, onChange, placeholder = 'Select', error }: Props) {
  const selected = options.find((o) => o.value === value);
  return (
    <Field label={label} error={error}>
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
          accessibilityLabel={`${label}: ${selected?.label ?? placeholder}`}
          style={[fieldStyles.box, error != null && fieldStyles.boxInvalid]}>
          <AireText size={14} color={selected ? Aire.text : Aire.muted} numberOfLines={1}>
            {`${selected?.label ?? placeholder}   ⌄`}
          </AireText>
        </View>
      </MenuView>
    </Field>
  );
}
