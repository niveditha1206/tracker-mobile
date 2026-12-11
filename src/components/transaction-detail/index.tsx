import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { Aire } from "@/constants/theme";

import { styles } from "./style";

export type TransactionDetailContent = {
  /** Small caps label above the amount, e.g. "EXPENSE". */
  kind: string;
  /** Already formatted with its sign, e.g. "− ₹2,450". */
  amount: string;
  title: string;
  /** e.g. "22 Nov 2026 · Manually recorded". */
  subtitle: string;
  /** Label/value pairs in the white card, e.g. Category → "Food & dining". */
  rows: { label: string; value: string }[];
  /** Shown under NOTES; the section hides when empty. */
  notes?: string | null;
  /** e.g. "Edit expense". */
  editLabel: string;
  onEdit: () => void;
  /** e.g. "Delete expense". */
  deleteLabel: string;
  onDelete: () => void;
};

type Props = {
  /** Undefined when the entry couldn't be found; `missingText` shows instead. */
  content: TransactionDetailContent | undefined;
  missingText: string;
};

/** The design's "Transaction details" screen, shared by expenses, income and savings. */
export function TransactionDetail({ content, missingText }: Props) {
  const insets = useSafeAreaInsets();
  const notes = content?.notes?.trim();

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
        <BackHeader title="Transaction details" />

        {content == null ? (
          <AireText size={12} color={Aire.muted} style={styles.missing}>
            {missingText}
          </AireText>
        ) : (
          <>
            <AireText
              size={10}
              weight="semibold"
              color={Aire.muted}
              style={styles.kind}
            >
              {content.kind}
            </AireText>
            <AireText
              size={42}
              weight="medium"
              tracking={-0.84}
              numberOfLines={1}
              adjustsFontSizeToFit
              style={styles.amount}
            >
              {content.amount}
            </AireText>
            <AireText size={22} weight="semibold" style={styles.title}>
              {content.title}
            </AireText>
            <AireText size={12} color={Aire.muted} style={styles.subtitle}>
              {content.subtitle}
            </AireText>

            <View style={styles.card}>
              {content.rows.map((row) => (
                <View key={row.label} accessible>
                  <AireText size={11} color={Aire.muted}>
                    {row.label}
                  </AireText>
                  <AireText size={14} weight="medium" style={styles.rowValue}>
                    {row.value}
                  </AireText>
                </View>
              ))}
            </View>

            {notes ? (
              <>
                <AireText
                  size={10}
                  weight="semibold"
                  color={Aire.muted}
                  style={styles.notesLabel}
                >
                  NOTES
                </AireText>
                <AireText size={13} style={styles.notes}>
                  {notes}
                </AireText>
              </>
            ) : null}
          </>
        )}
      </ScrollView>

      {content != null && (
        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom - 4, 24) },
          ]}
        >
          <PrimaryButton label={content.editLabel} onPress={content.onEdit} />
          <Pressable
            accessibilityRole="button"
            onPress={content.onDelete}
            style={({ pressed }) => [styles.delete, pressed && styles.pressed]}
          >
            <AireText size={13} weight="medium" color={Aire.danger}>
              {content.deleteLabel}
            </AireText>
          </Pressable>
        </View>
      )}
    </LinearGradient>
  );
}
