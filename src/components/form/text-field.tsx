import { TextInput, type TextInputProps } from 'react-native';

import { Aire } from '@/constants/theme';

import { Field, fieldStyles } from './field';

type Props = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...inputProps }: Props) {
  return (
    <Field label={label} error={error}>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={Aire.muted}
        style={[fieldStyles.box, fieldStyles.inputText, error != null && fieldStyles.boxInvalid]}
        {...inputProps}
      />
    </Field>
  );
}
