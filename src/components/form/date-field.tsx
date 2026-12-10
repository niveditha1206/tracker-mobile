import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { Field, fieldStyles } from './field';

type Props = {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  error?: string;
};

/**
 * A field showing the date as "18 Nov 2026 ⌄". Tapping it opens the system
 * date picker: a dialog on Android, and an inline calendar in a modal on iOS
 * (where the picker can only render inline).
 */
export function DateField({ label, value, onChange, error }: Props) {
  const [open, setOpen] = useState(false);

  const select = (date: Date) => {
    setOpen(false);
    onChange(date);
  };

  return (
    <Field label={label} error={error}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${dayjs(value).format('D MMMM YYYY')}`}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          fieldStyles.box,
          error != null && fieldStyles.boxInvalid,
          pressed && styles.pressed,
        ]}>
        <AireText size={14}>{`${dayjs(value).format('DD MMM YYYY')}   ⌄`}</AireText>
      </Pressable>

      {open &&
        (Platform.OS === 'android' ? (
          <DateTimePicker
            value={value}
            presentation="dialog"
            accentColor={Aire.blue}
            onValueChange={(_, date) => select(date)}
            onDismiss={() => setOpen(false)}
          />
        ) : (
          <Modal transparent animationType="fade" onRequestClose={() => setOpen(false)}>
            <Pressable
              accessibilityLabel="Close date picker"
              style={styles.backdrop}
              onPress={() => setOpen(false)}>
              {/* Stop taps on the card from closing the modal. */}
              <Pressable style={styles.sheet}>
                <DateTimePicker
                  value={value}
                  display="inline"
                  accentColor={Aire.blue}
                  onValueChange={(_, date) => select(date)}
                />
              </Pressable>
            </Pressable>
          </Modal>
        ))}
    </Field>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(10, 16, 36, 0.3)',
  },
  sheet: {
    borderRadius: 25,
    padding: 12,
    backgroundColor: Aire.surface,
    boxShadow: Aire.cardShadow,
  },
});
