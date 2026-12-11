import { Search } from 'lucide-react-native';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { fieldStyles } from '@/components/form/field';
import { Aire } from '@/constants/theme';

type Props = Omit<TextInputProps, 'style'> & {
  placeholder: string;
};

/** A rounded search box with a magnifier on the left. */
export function SearchField({ placeholder, ...inputProps }: Props) {
  return (
    <View style={styles.box}>
      <Search size={18} color={Aire.muted} strokeWidth={1.8} />
      <TextInput
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor={Aire.muted}
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={[fieldStyles.inputText, styles.input]}
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 48,
    borderRadius: 20,
    backgroundColor: Aire.surface,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    // Puts the text 49px from the edge, as in the design.
    gap: 15,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 13,
  },
});
