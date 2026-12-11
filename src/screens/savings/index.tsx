import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { SectionHeader } from "@/components/dashboard/section-header";
import { TransactionRow } from "@/components/dashboard/transaction-row";
import { EmptyState } from "@/components/empty-state";
import { PrimaryButton } from "@/components/form/primary-button";
import { GoalProgressRow } from "@/components/savings/goal-progress-row";
import { SavingsHero } from "@/components/savings/savings-hero";
import { Aire, Spacing } from "@/constants/theme";
import { formatINR, formatINRString } from "@/lib/format";

import {
  SAMPLE_MONTH,
  SAMPLE_SAVINGS_CONTRIBUTIONS,
  SAMPLE_SAVINGS_GOALS,
} from "./sample-data";
import {
  addedText,
  contributionsInMonth,
  formatTransactionDay,
  goalProgress,
  totalSaved,
} from "./selectors";
import { styles } from "./style";

export default function SavingsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const month = SAMPLE_MONTH;

  // Shaped like the API responses: all savings goals, and all contributions
  // (latest first).
  const goals = SAMPLE_SAVINGS_GOALS;
  const contributions = SAMPLE_SAVINGS_CONTRIBUTIONS;

  const monthContributions = contributionsInMonth(contributions, month);
  const progress = goalProgress(goals, contributions);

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
            Savings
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
          A little more for your future
        </AireText>

        <View style={styles.hero}>
          <SavingsHero
            amount={formatINR(totalSaved(contributions))}
            added={addedText(totalSaved(monthContributions), month)}
          />
        </View>

        <View style={styles.addButton}>
          <PrimaryButton
            label="+ Add savings"
            onPress={() => router.push("/add-savings")}
          />
        </View>

        <View style={styles.goalsHeader}>
          <SectionHeader
            title="Making space for"
            action="Add goal"
            onPressAction={() => router.push("/add-savings-goal")}
          />
        </View>
        <View style={styles.goalsCard}>
          {progress.length === 0 ? (
            <AireText size={12} color={Aire.muted} style={styles.goalsNotice}>
              No savings goals yet.
            </AireText>
          ) : (
            progress.map((g) => (
              <GoalProgressRow
                key={g.id}
                name={g.name}
                saved={g.saved}
                target={g.target}
                progress={g.progress}
                onPress={() =>
                  router.push({
                    pathname: "/edit-savings-goal/[id]",
                    params: { id: g.id },
                  })
                }
              />
            ))
          )}
        </View>

        <View style={styles.contributionsHeader}>
          <SectionHeader title="Your contributions" />
        </View>
        {contributions.length === 0 ? (
          <View style={styles.contributionsState}>
            <EmptyState
              actionLabel="+ Add savings"
              onAction={() => router.push("/add-savings")}
            />
          </View>
        ) : (
          <View style={styles.contributionsCard}>
            {monthContributions.length === 0 ? (
              <AireText size={12} color={Aire.muted} style={styles.notice}>
                Nothing set aside this month yet.
              </AireText>
            ) : (
              monthContributions.map((c) => (
                <TransactionRow
                  key={c.id}
                  direction="save"
                  name={c.name}
                  meta={`${formatTransactionDay(c.transactionDate)} · Manual entry`}
                  amount={formatINRString(c.amount)}
                  onPress={() =>
                    router.push({
                      pathname: "/savings-details/[id]",
                      params: { id: c.id },
                    })
                  }
                />
              ))
            )}
          </View>
        )}

        <AireText size={12} color={Aire.muted} style={styles.footer}>
          Every small step counts.
        </AireText>
      </ScrollView>
    </LinearGradient>
  );
}
