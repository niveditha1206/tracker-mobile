import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { ArrowUpRight } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CashflowCard } from "@/components/analytics/cashflow-card";
import { CashflowTrend } from "@/components/analytics/cashflow-trend";
import { FlowCard } from "@/components/analytics/flow-card";
import { InsightCard } from "@/components/analytics/insight-card";
import { SpendingDonut } from "@/components/analytics/spending-donut";
import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { Dropdown, DropdownButton } from "@/components/dropdown";
import { SegmentedControl } from "@/components/segmented-control";
import { Aire, Spacing } from "@/constants/theme";
import { formatINR } from "@/lib/format";

import {
  cashflowChange,
  comparisonLabel,
  monthlyTotals,
  netOf,
  type Period,
  PERIODS,
  type PeriodTotals,
  savingsInsight,
  thisPeriod,
  TREND_LENGTHS,
  type TrendLength,
  trendLengthOptions,
  trendPoints,
} from "./periods";
import {
  SAMPLE_EXPENSES,
  SAMPLE_MONTH,
  SAMPLE_MONTHLY_BALANCES,
  SAMPLE_PERIOD_CATEGORIES,
  SAMPLE_QUARTERLY_TOTALS,
  SAMPLE_WEEKLY_TOTALS,
  SAMPLE_YEARLY_TOTALS,
} from "./sample-data";
import {
  categoryTotals,
  expensesInMonth,
  spendingBreakdown,
} from "./selectors";
import { styles } from "./style";

// The longest choice; the series hold this many periods.
const MAX_TREND = TREND_LENGTHS[0];

/**
 * Totals for each period, oldest first (the last is the one on screen), and
 * that period's spending by category. Monthly comes from the monthly balances
 * and expenses; the rest are sample totals until the API offers them.
 */
function periodData(period: Period): {
  series: PeriodTotals[];
  categories: ReturnType<typeof categoryTotals>;
} {
  switch (period) {
    case "monthly":
      return {
        series: monthlyTotals(SAMPLE_MONTHLY_BALANCES, SAMPLE_MONTH, MAX_TREND),
        categories: categoryTotals(
          expensesInMonth(SAMPLE_EXPENSES, SAMPLE_MONTH),
        ),
      };
    case "weekly":
      return { series: SAMPLE_WEEKLY_TOTALS, categories: SAMPLE_PERIOD_CATEGORIES.weekly };
    case "quarterly":
      return { series: SAMPLE_QUARTERLY_TOTALS, categories: SAMPLE_PERIOD_CATEGORIES.quarterly };
    case "yearly":
      return { series: SAMPLE_YEARLY_TOTALS, categories: SAMPLE_PERIOD_CATEGORIES.yearly };
  }
}

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const [period, setPeriod] = useState<Period>("monthly");
  const [trendLength, setTrendLength] = useState<TrendLength>(MAX_TREND);
  const trendOptions = trendLengthOptions(period);

  const { series, categories } = periodData(period);
  const current = series.at(-1);
  const previous = series.at(-2);
  const breakdown = spendingBreakdown(categories);
  const insight = savingsInsight(period, current, previous);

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
            Analytics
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
          Track your spending at a glance
        </AireText>

        <View style={styles.periods}>
          <SegmentedControl
            options={PERIODS}
            value={period}
            onChange={setPeriod}
          />
        </View>

        <View style={styles.hero}>
          <CashflowCard
            amount={current ? formatINR(netOf(current)) : "—"}
            change={cashflowChange(current, previous)}
            comparison={
              current && previous
                ? comparisonLabel(period, current, previous)
                : ""
            }
          />
        </View>

        <View style={styles.flows}>
          <FlowCard
            direction="in"
            amount={current ? formatINR(current.income) : "—"}
          />
          <FlowCard
            direction="out"
            amount={current ? formatINR(current.outflow) : "—"}
          />
        </View>

        <View style={styles.trend}>
          <CashflowTrend
            points={trendPoints(period, series, trendLength)}
            action={
              <Dropdown
                options={trendOptions}
                value={trendLength}
                onChange={setTrendLength}
                style={styles.trendRange}
              >
                {(open) => (
                  <DropdownButton
                    label={
                      trendOptions.find((o) => o.value === trendLength)
                        ?.label ?? ""
                    }
                    accessibilityLabel="Trend length"
                    onPress={open}
                  />
                )}
              </Dropdown>
            }
          />
        </View>

        <View style={styles.breakdownCard}>
          <AireText size={16} weight="semibold">
            Spending Breakdown
          </AireText>
          <View style={styles.breakdownChart}>
            {breakdown.length === 0 ? (
              <AireText size={12} color={Aire.muted}>
                {`No expenses recorded ${thisPeriod(period)}.`}
              </AireText>
            ) : (
              <SpendingDonut items={breakdown} />
            )}
          </View>
        </View>

        {insight != null && (
          <View style={styles.insight}>
            <InsightCard title={insight.title} body={insight.body} />
          </View>
        )}

        <Pressable
          accessibilityRole="link"
          onPress={() => router.push("/analytics/reports")}
          style={({ pressed }) => [styles.reports, pressed && styles.pressed]}
        >
          <AireText size={13} weight="medium" color={Aire.blue}>
            Explore monthly reports
          </AireText>
          <ArrowUpRight size={18} color={Aire.blue} strokeWidth={1.8} />
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}
