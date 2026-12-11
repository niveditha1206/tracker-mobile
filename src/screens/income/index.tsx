import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { type ReactNode, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { SectionHeader } from "@/components/dashboard/section-header";
import { MonthHero } from "@/components/dashboard/month-hero";
import { TransactionRow } from "@/components/dashboard/transaction-row";
import { Dropdown } from "@/components/dropdown";
import { EmptyState } from "@/components/empty-state";
import { IncomeTrend } from "@/components/income/income-trend";
import { Aire, Spacing } from "@/constants/theme";
import { formatINR, formatINRString } from "@/lib/format";

import {
  SAMPLE_INCOME_SOURCES,
  SAMPLE_INCOME_TRANSACTIONS,
  SAMPLE_MONTH,
  SAMPLE_MONTHLY_BALANCES,
} from "./sample-data";
import {
  comparisonText,
  findMonth,
  formatTransactionDay,
  HISTORY_RANGES,
  type HistoryRange,
  isRising,
  sixMonthTrend,
  sourceBreakdown,
  transactionsInRange,
} from "./selectors";
import { styles } from "./style";

export default function IncomeScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const month = SAMPLE_MONTH;
  const previousMonth = month.subtract(1, "month");

  // Shaped like the API responses: monthly balances for the six months ending
  // at `month`, all income sources, and all income transactions.
  const balances = SAMPLE_MONTHLY_BALANCES;
  const sources = SAMPLE_INCOME_SOURCES;
  const transactions = SAMPLE_INCOME_TRANSACTIONS;

  const current = findMonth(balances, month);
  const trend = sixMonthTrend(balances, month);
  const breakdown = sourceBreakdown(sources, transactions, month);

  const [historyRange, setHistoryRange] = useState<HistoryRange>("all");
  const history = transactionsInRange(transactions, month, historyRange);
  const historyLabel =
    HISTORY_RANGES.find((r) => r.value === historyRange)?.label ?? "";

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
          <AireText size={28} weight="semibold" tracking={-0.56}>
            Income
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
          Every way you earn, together
        </AireText>

        <AireText
          size={12}
          weight="medium"
          color={Aire.muted}
          style={styles.month}
        >
          {`${month.format("MMMM YYYY")}  ⌄`}
        </AireText>

        <View style={styles.hero}>
          <MonthHero
            label="Earned this month"
            amount={formatINRString(current?.totalIncome)}
            comparison={comparisonText(
              current,
              findMonth(balances, previousMonth),
              previousMonth,
            )}
            addLabel="Add income"
            onAdd={() => router.push("/add-income")}
          />
        </View>

        <View style={styles.trend}>
          <IncomeTrend
            title={
              isRising(trend)
                ? "A steady upward rhythm"
                : "Your last six months"
            }
            months={trend}
          />
        </View>

        <View style={styles.sourcesHeader}>
          <SectionHeader
            title="Where it comes from"
            action="Manage"
            onPressAction={() => router.push("/income-sources")}
          />
        </View>
        <View style={styles.sourcesCard}>
          {breakdown.length === 0 ? (
            <Notice>No income sources yet.</Notice>
          ) : (
            breakdown.map((source) => (
              <TransactionRow
                key={source.id}
                direction="in"
                name={source.name}
                meta={
                  source.total > 0
                    ? `${(source.share * 100).toFixed(1)}% of monthly income`
                    : "Nothing this month"
                }
                amount={formatINR(source.total)}
              />
            ))
          )}
        </View>

        <View style={styles.historyHeader}>
          <Dropdown
            options={HISTORY_RANGES}
            value={historyRange}
            onChange={setHistoryRange}
          >
            {(open) => (
              <SectionHeader
                title="Income history"
                action={`${historyLabel} ⌄`}
                actionTone="muted"
                onPressAction={open}
              />
            )}
          </Dropdown>
        </View>
        {transactions.length === 0 ? (
          <View style={styles.historyCard}>
            <EmptyState
              actionLabel="+ Add income"
              onAction={() => router.push("/add-income")}
            />
          </View>
        ) : history.length === 0 ? (
          <View style={styles.historyCard}>
            <Notice>Nothing in this date range.</Notice>
          </View>
        ) : (
          <View style={[styles.card, styles.historyCard]}>
            {history.map((t) => (
              <TransactionRow
                key={t.id}
                direction="in"
                name={t.notes?.trim() || t.incomeSource.name}
                meta={`${t.incomeSource.name} · ${formatTransactionDay(t.transactionDate)}`}
                amount={`+ ${formatINRString(t.amount)}`}
                onPress={() =>
                  router.push({
                    pathname: "/income-details/[id]",
                    params: { id: t.id },
                  })
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

function Notice({ children }: { children: ReactNode }) {
  return (
    <AireText size={12} color={Aire.muted} style={styles.notice}>
      {children}
    </AireText>
  );
}
