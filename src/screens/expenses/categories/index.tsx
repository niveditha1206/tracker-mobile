import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { TOASTS, useToast } from "@/components/toast";
import { Aire } from "@/constants/theme";
import {
  SAMPLE_EXPENSE_CATEGORIES,
  SAMPLE_EXPENSES,
} from "@/screens/expenses/sample-data";
import {
  countLabel,
  dotColor,
  splitByActive,
} from "@/screens/income/sources/selectors";
import type { ExpenseCategory } from "@/types/expenses";

import { styles } from "./style";

/** Active and inactive expense categories, laid out like Income sources. */
export default function ExpenseCategoriesScreen() {
  const insets = useSafeAreaInsets();
  const showToast = useToast();

  // Sample data until there's an expense categories API. Held in state so
  // Reactivate has a visible effect; swap for a query + mutation later.
  const [categories, setCategories] = useState<ExpenseCategory[]>(
    SAMPLE_EXPENSE_CATEGORIES,
  );
  const counts = new Map<string, number>();
  for (const e of SAMPLE_EXPENSES) {
    counts.set(e.categoryId, (counts.get(e.categoryId) ?? 0) + 1);
  }
  const { active, inactive } = splitByActive(categories);

  const reactivate = (id: string) => {
    setCategories((list) =>
      list.map((c) => (c.id === id ? { ...c, isActive: true } : c)),
    );
    showToast(TOASTS.reactivated);
  };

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
        <BackHeader title="Categories" />
        <AireText size={12} color={Aire.muted} style={styles.subtitle}>
          Your spending, in your own words.
        </AireText>

        <AireText
          size={10}
          weight="semibold"
          color={Aire.muted}
          style={styles.activeLabel}
        >
          {`ACTIVE · ${active.length}`}
        </AireText>
        <View style={styles.activeCard}>
          {active.length === 0 ? (
            <AireText size={12} color={Aire.muted} style={styles.empty}>
              No active categories. Add one to start logging expenses.
            </AireText>
          ) : (
            active.map((category, i) => (
              <Pressable
                key={category.id}
                accessibilityRole="button"
                accessibilityHint="Opens category details"
                onPress={() =>
                  router.push({
                    pathname: "/expense-category/[id]",
                    params: { id: category.id },
                  })
                }
                style={({ pressed }) => [
                  styles.activeRow,
                  pressed && styles.pressed,
                ]}
              >
                <View style={[styles.dot, { backgroundColor: dotColor(i) }]} />
                <View style={styles.details}>
                  <AireText size={14} weight="medium" numberOfLines={1}>
                    {category.name}
                  </AireText>
                  <AireText size={10} color={Aire.muted} style={styles.meta}>
                    {countLabel(counts.get(category.id) ?? 0)}
                  </AireText>
                </View>
                <AireText size={20} color={Aire.muted}>
                  ›
                </AireText>
              </Pressable>
            ))
          )}
        </View>

        {inactive.length > 0 && (
          <>
            <AireText
              size={10}
              weight="semibold"
              color={Aire.muted}
              style={styles.inactiveLabel}
            >
              {`INACTIVE · ${inactive.length}`}
            </AireText>
            <View style={styles.inactiveList}>
              {inactive.map((category) => (
                <View key={category.id} style={styles.inactiveCard}>
                  <View style={styles.details}>
                    <AireText
                      size={14}
                      weight="medium"
                      color={Aire.muted}
                      numberOfLines={1}
                    >
                      {category.name}
                    </AireText>
                    <AireText size={10} color={Aire.muted} style={styles.meta}>
                      Hidden from new entries
                    </AireText>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Reactivate ${category.name}`}
                    hitSlop={12}
                    onPress={() => reactivate(category.id)}
                    style={({ pressed }) => pressed && styles.pressed}
                  >
                    <AireText size={10} weight="medium" color={Aire.blue}>
                      Reactivate
                    </AireText>
                  </Pressable>
                </View>
              ))}
            </View>
          </>
        )}

        <AireText size={10} color={Aire.muted} style={styles.footnote}>
          Past transactions always keep their original label.
        </AireText>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom - 10, 24) },
        ]}
      >
        <PrimaryButton
          label="+ Add category"
          onPress={() => router.push("/new-expense-category")}
        />
      </View>
    </LinearGradient>
  );
}
