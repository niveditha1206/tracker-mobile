import { Modal, Pressable } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { styles } from './style';

type Props = {
  visible: boolean;
  title: string;
  /** The item being acted on, e.g. "Brand strategy project · ₹30,000". */
  subtitle?: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

/**
 * The design's "Aire / Delete income" card: a centred dialog with a neutral
 * cancel button above a red confirm button. Tapping outside cancels.
 */
export function ConfirmDialog({
  visible,
  title,
  subtitle,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}>
      <Pressable accessibilityLabel={cancelLabel} style={styles.backdrop} onPress={onCancel}>
        {/* Stop taps on the card from reaching the backdrop. */}
        <Pressable accessibilityViewIsModal style={styles.card}>
          <AireText size={20} weight="semibold" accessibilityRole="header">
            {title}
          </AireText>
          {subtitle != null && (
            <AireText size={12} color={Aire.muted} style={styles.subtitle}>
              {subtitle}
            </AireText>
          )}
          <AireText size={12} color={Aire.muted} style={styles.message}>
            {message}
          </AireText>

          <Pressable
            accessibilityRole="button"
            onPress={onCancel}
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}>
            <AireText size={13} weight="medium">
              {cancelLabel}
            </AireText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onConfirm}
            style={({ pressed }) => [styles.confirm, pressed && styles.pressed]}>
            <AireText size={13} weight="semibold" color={Aire.surface}>
              {confirmLabel}
            </AireText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
