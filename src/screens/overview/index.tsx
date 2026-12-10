import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { MoneyMovement } from "@/components/dashboard/money-movement";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import {
  SAMPLE_ACTIVITY,
  SAMPLE_DAILY_SPEND,
} from "@/components/dashboard/sample-data";
import { SpendingTrend } from "@/components/dashboard/spending-trend";
import { Aire, Spacing } from "@/constants/theme";
import { formatINRString } from "@/lib/format";
import { getMonthlyBalances } from "@/services/api/monthly-balances";

import { styles } from "./style";

export default function OverviewScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const month = dayjs();

  const monthKey = month.format("YYYY-MM");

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

        <AireText
          size={12}
          weight="medium"
          color={Aire.muted}
          style={styles.month}
        >
          {`${month.format("MMMM YYYY")}  ⌄`}
        </AireText>
        {isError && (
          <AireText size={11} color={Aire.coral}>
            Couldn&apos;t load this month&apos;s balances.
          </AireText>
        )}

        <View style={styles.balance}>
          <BalanceCard amount={formatINRString(current?.closingBalance)} />
        </View>

        <View style={styles.quickActions}>
          <QuickActions />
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
          <RecentActivity items={SAMPLE_ACTIVITY} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
