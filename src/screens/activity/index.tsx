import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { TransactionRow } from "@/components/dashboard/transaction-row";
import { Dropdown, DropdownButton } from "@/components/dropdown";
import { EmptyState } from "@/components/empty-state";
import { Aire, Spacing } from "@/constants/theme";

import {
  SAMPLE_EXPENSES,
  SAMPLE_INCOME_TRANSACTIONS,
  SAMPLE_SAVINGS_CONTRIBUTIONS,
  SAMPLE_TODAY,
} from "./sample-data";
import {
  ACTIVITY_RANGES,
  type ActivityEntry,
  type ActivityRange,
  activityFeed,
  entriesInRange,
  groupByDay,
  rangeTitle,
} from "./selectors";
import { styles } from "./style";

const DIRECTIONS = { expense: "out", income: "in", savings: "save" } as const;

function openEntry(entry: ActivityEntry) {
  const params = { id: entry.id };
  switch (entry.kind) {
    case "expense":
      return router.push({ pathname: "/expense-details/[id]", params });
    case "income":
      return router.push({ pathname: "/income-details/[id]", params });
    case "savings":
      return router.push({ pathname: "/savings-details/[id]", params });
  }
}

/** The design's "Full activity list" (node 114:1243), opened from Overview's "See all". */
export default function ActivityScreen() {
  const insets = useSafeAreaInsets();
  const [range, setRange] = useState<ActivityRange>("this-month");
  const today = SAMPLE_TODAY;

  // Sample data until there's an activity endpoint.
  const feed = activityFeed(
    SAMPLE_EXPENSES,
    SAMPLE_INCOME_TRANSACTIONS,
    SAMPLE_SAVINGS_CONTRIBUTIONS,
  );
  const days = groupByDay(entriesInRange(feed, range, today));
  const rangeLabel =
    ACTIVITY_RANGES.find((r) => r.value === range)?.label ?? "";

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
            paddingTop: insets.top + 17,
            paddingBottom: insets.bottom + Spacing.four,
          },
        ]}
      >
        <BackHeader title="Full activity list" />

        <View style={styles.overview}>
          <AireText size={10} weight="semibold" color={Aire.blue}>
            {rangeTitle(range, today)}
          </AireText>
          <AireText
            size={23}
            weight="semibold"
            accessibilityRole="header"
            style={styles.overviewLine}
          >
            All transactions
          </AireText>
          <AireText size={12} color={Aire.muted} style={styles.overviewLine}>
            Expenses, income and savings in one place.
          </AireText>

          <Dropdown
            options={ACTIVITY_RANGES}
            value={range}
            onChange={setRange}
            style={styles.range}
          >
            {(open) => (
              <DropdownButton
                bordered
                label={rangeLabel}
                accessibilityLabel="Date range"
                onPress={open}
              />
            )}
          </Dropdown>
        </View>

        {feed.length === 0 ? (
          <View style={styles.state}>
            <EmptyState
              actionLabel="+ Add an expense"
              onAction={() => router.push("/add-expense")}
            />
          </View>
        ) : days.length === 0 ? (
          <AireText size={12} color={Aire.muted} style={styles.state}>
            {`Nothing recorded ${range === "last-7-days" ? "in the last 7 days" : "this month"} yet.`}
          </AireText>
        ) : (
          <View style={styles.days}>
            {days.map((d) => (
              <View key={d.day}>
                <AireText size={12} weight="semibold">
                  {d.label}
                </AireText>
                <View style={styles.dayCard}>
                  {d.entries.map((entry) => (
                    <TransactionRow
                      key={`${entry.kind}-${entry.id}`}
                      direction={DIRECTIONS[entry.kind]}
                      name={entry.name}
                      meta={entry.meta}
                      amount={entry.amount}
                      onPress={() => openEntry(entry)}
                    />
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}
