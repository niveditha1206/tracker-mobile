import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { MoneyMovement } from "@/components/dashboard/money-movement";
import {
  type QuickAction,
  QuickActions,
} from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import {
  SAMPLE_ACTIVITY,
  SAMPLE_DAILY_SPEND,
} from "@/components/dashboard/sample-data";
import { SpendingTrend } from "@/components/dashboard/spending-trend";
import { Dropdown } from "@/components/dropdown";
import { Aire, Spacing } from "@/constants/theme";
import { formatINRString } from "@/lib/format";
import { getMonthlyBalances } from "@/services/api/monthly-balances";

import { styles } from "./style";

const ADD_ROUTES = {
  expense: "/add-expense",
  income: "/add-income",
  savings: "/add-savings",
} as const satisfies Record<QuickAction, string>;

/** How many months back the month menu reaches, this one included. */
const MONTH_CHOICES = 6;

export default function OverviewScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const [monthKey, setMonthKey] = useState(() => dayjs().format("YYYY-MM"));
  const month = dayjs(`${monthKey}-01`);
  const monthOptions = Array.from({ length: MONTH_CHOICES }, (_, i) => {
    const m = dayjs().subtract(i, "month");
    return { value: m.format("YYYY-MM"), label: m.format("MMMM YYYY") };
  });

  const { data, isError } = useQuery({
    queryKey: ["monthly-balances", monthKey, monthKey],
    queryFn: () => getMonthlyBalances(monthKey, monthKey),
  });
  // `month` is stored at UTC midnight: compare its "YYYY-MM" prefix rather than
  // the local instant, which falls in the previous month west of UTC.
  const current = data?.find((b) => b.month.slice(0, 7) === monthKey);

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
            Overview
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
          Your money, at a glance
        </AireText>

        <Dropdown
          options={monthOptions}
          value={monthKey}
          onChange={setMonthKey}
          align="left"
          style={styles.month}
        >
          {(open) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Month: ${month.format("MMMM YYYY")}`}
              accessibilityHint="Opens a menu"
              hitSlop={8}
              onPress={open}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <AireText size={12} weight="medium" color={Aire.muted}>
                {`${month.format("MMMM YYYY")}  ⌄`}
              </AireText>
            </Pressable>
          )}
        </Dropdown>
        {isError && (
          <AireText size={11} color={Aire.danger}>
            Couldn&apos;t load this month&apos;s balances.
          </AireText>
        )}

        <View style={styles.balance}>
          <BalanceCard amount={formatINRString(current?.closingBalance)} />
        </View>

        <View style={styles.quickActions}>
          <QuickActions
            onPress={(action) => router.push(ADD_ROUTES[action])}
          />
        </View>

        <View style={styles.movement}>
          <MoneyMovement
            income={formatINRString(current?.totalIncome)}
            expenses={formatINRString(current?.totalExpenses)}
            saved={formatINRString(current?.savings)}
          />
        </View>

        <View style={styles.trend}>
          <SpendingTrend data={SAMPLE_DAILY_SPEND} />
        </View>

        <View style={styles.activity}>
          <RecentActivity
            items={SAMPLE_ACTIVITY}
            onSeeAll={() => router.push("/activity")}
            onPressItem={(item) =>
              router.push({
                pathname:
                  item.type === "income"
                    ? "/income-details/[id]"
                    : "/expense-details/[id]",
                params: { id: item.id },
              })
            }
            onAddFirst={() => router.push("/add-expense")}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
