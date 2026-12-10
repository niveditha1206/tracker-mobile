import { router } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";

import { styles } from "./style";

type Props = {
  title: string;
  /** Shown on the right, e.g. a "Delete" link. */
  action?: ReactNode;
};

/** The pushed-screen header: a blue ‹ back button and a 20px title. */
export function BackHeader({ title, action }: Props) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        hitSlop={12}
        onPress={() => router.back()}
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}
      >
        <AireText size={27} color={Aire.blue}>
          ‹
        </AireText>
      </Pressable>
      <AireText
        size={20}
        weight="semibold"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </AireText>
      {action}
    </View>
  );
}
