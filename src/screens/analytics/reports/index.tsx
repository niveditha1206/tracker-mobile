import dayjs from "dayjs";
import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ComparisonBars } from "@/components/analytics/comparison-bars";
import { ExportButton } from "@/components/analytics/export-button";
import { MonthSelect } from "@/components/analytics/month-select";
import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Aire, Spacing } from "@/constants/theme";

import {
  SAMPLE_EXPENSES,
  SAMPLE_MONTH,
  SAMPLE_MONTHLY_BALANCES,
} from "../sample-data";
import {
  categoryShares,
  categoryTotals,
  comparisonRows,
  expensesInMonth,
  findMonth,
  headline,
  monthOptions,
  spendingBreakdown,
} from "./selectors";
import { styles } from "./style";

/** A one-month report: how it compares with the month before, and exports. */
export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();

  // Shaped like the API responses: monthly balances and all expenses.
  const balances = SAMPLE_MONTHLY_BALANCES;
  const [monthKey, setMonthKey] = useState(SAMPLE_MONTH.format("YYYY-MM"));

  const month = dayjs(`${monthKey}-01`);
  const previousMonth = month.subtract(1, "month");
  const current = findMonth(balances, month);
  const previous = findMonth(balances, previousMonth);
  const { title, subtitle } = headline(current, previous, previousMonth);
  const shares = categoryShares(
    spendingBreakdown(categoryTotals(expensesInMonth(SAMPLE_EXPENSES, month))),
  );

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
          {
            paddingTop: insets.top + 12,
            paddingBottom: tabBarHeight + Spacing.four,
          },
        ]}
      >
        <View style={styles.header}>
          <AireText
            size={28}
            weight="semibold"
            tracking={-0.56}
            accessibilityRole="header"
          >
            Reports
          </AireText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Settings"
            onPress={() => router.push("/settings")}
            style={({ pressed }) => [
              styles.settings,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={require("@/assets/images/dashboard/settings.svg")}
              style={styles.settingsIcon}
            />
          </Pressable>
        </View>
        <AireText
          size={12}
          color={Aire.muted}
          tracking={-0.12}
          style={styles.subtitle}
        >
          Your money, in perspective
        </AireText>

        <View style={styles.monthSelect}>
          <MonthSelect
            options={monthOptions(balances)}
            value={monthKey}
            onChange={setMonthKey}
          />
        </View>

        <AireText
          size={26}
          weight="semibold"
          style={styles.headline}
        >
          {title}
        </AireText>
        <AireText size={12} color={Aire.muted} style={styles.headlineSubtitle}>
          {subtitle}
        </AireText>

        {current != null && (
          <View style={styles.comparisonCard}>
            <ComparisonBars
              rows={comparisonRows(current, previous)}
              previousLabel={previousMonth.format("MMM")}
            />
          </View>
        )}

        <View style={styles.sectionHeader}>
          <SectionHeader title="Category analysis" />
        </View>
        <View style={styles.categoryCard}>
          {shares.length === 0 ? (
            <AireText size={12} color={Aire.muted} style={styles.notice}>
              No expenses recorded this month.
            </AireText>
          ) : (
            shares.map((c) => (
              <View key={c.key} style={styles.categoryRow}>
                <AireText size={12} numberOfLines={1} style={styles.categoryName}>
                  {c.name}
                </AireText>
                <AireText size={12} weight="medium" color={Aire.muted}>
                  {c.share}
                </AireText>
              </View>
            ))
          )}
        </View>

        <AireText size={18} weight="semibold" style={styles.exportTitle}>
          Take the details with you.
        </AireText>
        <AireText size={11} color={Aire.muted} style={styles.exportSubtitle}>
          Exports include the selected month only.
        </AireText>
        {/* TODO: generate the files (e.g. expo-print for PDF, expo-sharing to share). */}
        <View style={styles.exportButtons}>
          <ExportButton format="PDF" />
          <ExportButton format="CSV" variant="secondary" />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
