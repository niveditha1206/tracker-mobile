import { Modal, Pressable } from "react-native";

import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";

import { styles } from "./style";

/** The design's three confirmation cards, by name. */
export const NOTICES = {
  saved: {
    title: "Entry saved",
    message: "You can come back and edit it anytime.",
  },
  done: {
    title: "All done",
    message: "Your changes have been applied.",
  },
} as const;

type Props = {
  visible: boolean;
  title: string;
  /** e.g. "You can come back and edit it anytime." */
  message: string;
  /** Called by Done, by tapping outside, and by the Android back button. */
  onDone: () => void;
};

/**
 * The design's "Entry saved" / "Your report is ready" / "All done" card: a
 * short confirmation with a single Done button.
 */
export function NoticeSheet({ visible, title, message, onDone }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDone}
    >
      <Pressable accessibilityLabel="Done" style={styles.backdrop} onPress={onDone}>
        {/* Stop taps on the card from reaching the backdrop. */}
        <Pressable accessibilityViewIsModal style={styles.card}>
          <AireText
            size={22}
            weight="semibold"
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
          >
            {title}
          </AireText>
          <AireText size={12} color={Aire.muted} style={styles.message}>
            {message}
          </AireText>
          <Pressable
            accessibilityRole="button"
            onPress={onDone}
            style={({ pressed }) => [styles.done, pressed && styles.pressed]}
          >
            <AireText size={13} weight="semibold" color={Aire.surface}>
              Done
            </AireText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
