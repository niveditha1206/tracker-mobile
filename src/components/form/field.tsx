import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire, InterFont } from '@/constants/theme';

type Props = {
  label: string;
  error?: string;
  children: ReactNode;
};

/** The design's "Aire / Field": a label above a 50px input box. */
export function Field({ label, error, children }: Props) {
  return (
    <View>
      <AireText size={12} weight="medium" color={Aire.muted}>
        {label}
      </AireText>
      <View style={styles.control}>{children}</View>
      {error != null && (
        <AireText size={12} weight="medium" color={Aire.danger} style={styles.error}>
          {error}
        </AireText>
      )}
    </View>
  );
}

export const fieldStyles = StyleSheet.create({
  box: {
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Aire.silver,
    backgroundColor: Aire.input,
    paddingHorizontal: 13,
    justifyContent: 'center',
  },
  // Figma "Aire / Validation error": a 1.5px danger border.
  boxInvalid: { borderWidth: 1.5, borderColor: Aire.danger },
  /** Matches the 14px Inter value text; for TextInput, which can't use AireText. */
  inputText: {
    fontFamily: InterFont.regular,
    fontSize: 14,
    color: Aire.text,
    padding: 0,
  },
});

const styles = StyleSheet.create({
  control: { marginTop: 9 },
  error: { marginTop: 13 },
});
