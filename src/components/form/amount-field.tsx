import { StyleSheet, TextInput, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire, InterFont } from '@/constants/theme';
import { displayAmount, sanitizeAmount } from '@/lib/amount';

type Props = {
  /** Raw digits, e.g. "12000.5"; shown as "₹12,000.5". */
  value: string;
  onChange: (raw: string) => void;
  onBlur?: () => void;
  error?: string;
  autoFocus?: boolean;
  /** Small grey line under the amount. */
  caption?: string;
};

/** The big "AMOUNT · INR" input at the top of the add/edit forms. */
export function AmountField({ value, onChange, onBlur, error, autoFocus, caption }: Props) {
  return (
    <View>
      <AireText size={10} weight="semibold" color={Aire.muted}>
        AMOUNT · INR
      </AireText>
      <TextInput
        accessibilityLabel="Amount in rupees"
        value={displayAmount(value)}
        onChangeText={(text) => onChange(sanitizeAmount(text))}
        onBlur={onBlur}
        placeholder="₹0"
        placeholderTextColor={Aire.muted}
        keyboardType="decimal-pad"
        autoFocus={autoFocus}
        style={styles.input}
      />
      {error != null && (
        <AireText size={12} weight="medium" color={Aire.danger} style={styles.error}>
          {error}
        </AireText>
      )}
      {caption != null && (
        <AireText size={12} color={Aire.muted} style={styles.caption}>
          {caption}
        </AireText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    marginTop: 16,
    height: 62,
    padding: 0,
    fontFamily: InterFont.medium,
    fontSize: 46,
    letterSpacing: -0.92,
    color: Aire.text,
    includeFontPadding: false,
  },
  error: { marginTop: 8 },
  caption: { marginTop: 7 },
});
