import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";

import { styles } from "./style";

export type ClassificationDetailContent = {
  name: string;
  isActive: boolean;
  /** How many transactions use it (undefined while loading); only unused ones can be deleted. */
  transactionCount: number | undefined;
  /** e.g. "₹10,000 spent this month". */
  monthText: string;
  /** e.g. "Edit category". */
  editLabel: string;
  onEdit: () => void;
  /** Opens the deactivate confirmation, or reactivates straight away. */
  onToggleActive: () => void;
  /** e.g. "Delete category"; offered only while nothing uses it. */
  deleteLabel: string;
  onDelete: () => void;
  /** Disables the buttons while a change is being saved. */
  busy?: boolean;
};

type Props = {
  /** e.g. "Category details". */
  title: string;
  /** Undefined while loading or when not found; `placeholder` shows instead. */
  content: ClassificationDetailContent | undefined;
  placeholder?: ReactNode;
};

/**
 * The design's "Category details" / "Source details" screen: what uses this
 * label, with edit, deactivate and (for unused labels) delete.
 */
export function ClassificationDetail({ title, content, placeholder }: Props) {
  const insets = useSafeAreaInsets();
  const count = content?.transactionCount;

  return (
    <LinearGradient
      colors={[Aire.bgTop, Aire.bg, Aire.bgBottom]}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 17 },
        ]}
      >
        <BackHeader title={title} />

        {content == null ? (
          <View style={styles.placeholder}>{placeholder}</View>
        ) : (
          <>
            <AireText
              size={32}
              weight="semibold"
              tracking={-0.64}
              style={styles.name}
            >
              {content.name}
            </AireText>
            <AireText
              size={12}
              weight="medium"
              color={content.isActive ? Aire.blue : Aire.muted}
              style={styles.status}
            >
              {content.isActive ? "Active" : "Inactive · hidden from new entries"}
            </AireText>

            <View style={styles.card}>
              <AireText size={10} weight="semibold" color={Aire.muted}>
                USED IN
              </AireText>
              <AireText size={21} weight="semibold" style={styles.count}>
                {count == null
                  ? "Counting…"
                  : `${count} ${count === 1 ? "transaction" : "transactions"}`}
              </AireText>
              <AireText size={13} color={Aire.muted} style={styles.month}>
                {content.monthText}
              </AireText>
              <AireText size={11} color={Aire.muted} style={styles.cardNote}>
                Changes won’t remove past transactions.
              </AireText>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: content.busy }}
              disabled={content.busy}
              onPress={content.onEdit}
              style={({ pressed }) => [
                styles.edit,
                (pressed || content.busy) && styles.pressed,
              ]}
            >
              <AireText size={13} weight="semibold" color={Aire.surface}>
                {content.editLabel}
              </AireText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: content.busy }}
              disabled={content.busy}
              onPress={content.onToggleActive}
              style={({ pressed }) => [
                styles.secondary,
                (pressed || content.busy) && styles.pressed,
              ]}
            >
              <AireText
                size={13}
                weight="semibold"
                color={content.isActive ? Aire.text : Aire.blue}
              >
                {content.isActive ? "Deactivate" : "Reactivate"}
              </AireText>
            </Pressable>
            {count === 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: content.busy }}
                disabled={content.busy}
                onPress={content.onDelete}
                style={({ pressed }) => [
                  styles.delete,
                  (pressed || content.busy) && styles.pressed,
                ]}
              >
                <AireText size={13} weight="medium" color={Aire.danger}>
                  {content.deleteLabel}
                </AireText>
              </Pressable>
            )}

            <View style={styles.rules}>
              <AireText size={11} color={Aire.muted}>
                Only unused classifications can be deleted.
              </AireText>
              <AireText size={11} color={Aire.muted}>
                Deactivate to keep your history intact.
              </AireText>
            </View>
          </>
        )}
      </ScrollView>
    </LinearGradient>
  );
}
