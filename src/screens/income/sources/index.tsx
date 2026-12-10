import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { Aire } from "@/constants/theme";
import {
  getIncomeSources,
  getIncomeTransactions,
  updateIncomeSources,
} from "@/services/api/income";
import type { IncomeSource } from "@/types/income";

import {
  countLabel,
  dotColor,
  splitByActive,
  transactionCounts,
} from "./selectors";
import { styles } from "./style";

/** The design's "Aire / Manage sources": active and inactive income sources. */
export default function IncomeSourcesScreen() {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();

  const sources = useQuery({
    queryKey: ["income-sources"],
    queryFn: getIncomeSources,
  });
  // Only for the per-source counts; the list still shows if this fails.
  const transactions = useQuery({
    queryKey: ["income-transactions"],
    queryFn: getIncomeTransactions,
  });

  const reactivate = useMutation({
    mutationFn: (source: IncomeSource) =>
      updateIncomeSources(source.id, source.name, true),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["income-sources"] }),
  });

  const counts = transactions.data
    ? transactionCounts(transactions.data)
    : undefined;
  const { active, inactive } = splitByActive(sources.data ?? []);

  const refresh = () => {
    sources.refetch();
    transactions.refetch();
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
        refreshControl={
          <RefreshControl
            refreshing={sources.isRefetching}
            onRefresh={refresh}
            tintColor={Aire.blue}
            colors={[Aire.blue]}
          />
        }
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 17 },
        ]}
      >
        <BackHeader title="Income sources" />
        <AireText size={12} color={Aire.muted} style={styles.subtitle}>
          Every way you earn, organized by you.
        </AireText>

        {sources.isPending ? (
          <View style={styles.status}>
            <ActivityIndicator
              color={Aire.blue}
              accessibilityLabel="Loading income sources"
            />
          </View>
        ) : sources.isError ? (
          <View style={styles.status}>
            <AireText size={12} color={Aire.coral}>
              Couldn&apos;t load your income sources.
            </AireText>
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => sources.refetch()}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <AireText size={12} weight="medium" color={Aire.blue}>
                Try again
              </AireText>
            </Pressable>
          </View>
        ) : (
          <>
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
                  No active sources. Add one to start logging income.
                </AireText>
              ) : (
                active.map((source, i) => (
                  // Opens "Source details" once that screen exists.
                  <View key={source.id} style={styles.activeRow}>
                    <View
                      style={[styles.dot, { backgroundColor: dotColor(i) }]}
                    />
                    <View style={styles.details}>
                      <AireText size={14} weight="medium" numberOfLines={1}>
                        {source.name}
                      </AireText>
                      {counts && (
                        <AireText
                          size={10}
                          color={Aire.muted}
                          style={styles.meta}
                        >
                          {countLabel(counts.get(source.id) ?? 0)}
                        </AireText>
                      )}
                    </View>
                    <AireText size={20} color={Aire.muted}>
                      ›
                    </AireText>
                  </View>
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
                  {inactive.map((source) => {
                    const pending =
                      reactivate.isPending &&
                      reactivate.variables?.id === source.id;
                    return (
                      <View key={source.id} style={styles.inactiveCard}>
                        <View style={styles.details}>
                          <AireText
                            size={14}
                            weight="medium"
                            color={Aire.muted}
                            numberOfLines={1}
                          >
                            {source.name}
                          </AireText>
                          <AireText
                            size={10}
                            color={Aire.muted}
                            style={styles.meta}
                          >
                            Hidden from new entries
                          </AireText>
                        </View>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Reactivate ${source.name}`}
                          accessibilityState={{ disabled: pending }}
                          disabled={pending}
                          hitSlop={12}
                          onPress={() => reactivate.mutate(source)}
                          style={({ pressed }) =>
                            (pressed || pending) && styles.pressed
                          }
                        >
                          <AireText size={10} weight="medium" color={Aire.blue}>
                            Reactivate
                          </AireText>
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              </>
            )}
            {reactivate.isError && (
              <AireText size={11} color={Aire.coral} style={styles.error}>
                Couldn&apos;t reactivate that source. Try again.
              </AireText>
            )}

            <AireText size={10} color={Aire.muted} style={styles.footnote}>
              Past transactions always keep their original label.
            </AireText>
          </>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom - 10, 24) },
        ]}
      >
        <PrimaryButton
          label="+ Add income source"
          onPress={() => router.push("/new-income-source")}
        />
      </View>
    </LinearGradient>
  );
}
