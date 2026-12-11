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
  /** `danger` (red) for deleting; `primary` (blue) for reversible actions like deactivating. */
  tone?: 'danger' | 'primary';
  /** 20 by default; the delete-goal card uses 18. */
  titleSize?: number;
};

/**
 * The design's "Aire / Delete income" and "Aire / Deactivate category" cards:
 * a centred dialog with a neutral cancel button above the confirm button.
 * Tapping outside cancels.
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
  tone = 'danger',
  titleSize = 20,
}: Props) {
  // Line breaks in the message set its wrapping, so it isn't narrowed.
  const brokenByHand = message.includes('\n');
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
          <AireText size={titleSize} weight="semibold" accessibilityRole="header">
            {title}
          </AireText>
          {subtitle != null && (
            <AireText
              size={12}
              color={Aire.muted}
              // Keeps the subtitle 48px below the title's top whatever its size.
              style={[styles.subtitle, { marginTop: 48 - titleSize * 1.35 }]}>
              {subtitle}
            </AireText>
          )}
          <AireText
            size={12}
            color={Aire.muted}
            style={[styles.message, brokenByHand && styles.messageFree]}>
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
            style={({ pressed }) => [
              styles.confirm,
              tone === 'primary' && styles.confirmPrimary,
              pressed && styles.pressed,
            ]}>
            <AireText size={13} weight="semibold" color={Aire.surface}>
              {confirmLabel}
            </AireText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
