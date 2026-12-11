import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarHeight } from "@/components/app-tabs";
import { AireText } from "@/components/dashboard/aire-text";
import { MonthHero } from "@/components/dashboard/month-hero";
import { TransactionRow } from "@/components/dashboard/transaction-row";
import { EmptyState } from "@/components/empty-state";
import { CategoryBar } from "@/components/expenses/category-bar";
import { FilterChip } from "@/components/expenses/filter-chip";
import { FilterSheet } from "@/components/expenses/filter-sheet";
import { SearchField } from "@/components/expenses/search-field";
import { NoResults } from "@/components/no-results";
import { Aire, Spacing } from "@/constants/theme";
import { formatINRString } from "@/lib/format";

import {
  SAMPLE_EXPENSE_CATEGORIES,
  SAMPLE_EXPENSES,
  SAMPLE_MONTH,
  SAMPLE_MONTHLY_BALANCES,
} from "./sample-data";
import { PAYMENT_METHOD_OPTIONS } from "./form/form";
import {
  activityLabel,
  categorySegments,
  categoryTotals,
  chipLabel,
  comparisonText,
  DATE_RANGES,
  DEFAULT_RANGE,
  expenseMeta,
  expensesInMonth,
  expensesInRange,
  filterExpenses,
  findMonth,
  monthNote,
} from "./selectors";
import { styles } from "./style";

/** How many category chips show before "More filters". */
const PINNED_CHIPS = 2;

const RANGE_OPTIONS = DATE_RANGES.map(({ value, label }) => ({ value, label }));
const PAYMENT_OPTIONS = [
  { value: "", label: "All payment methods" },
  ...PAYMENT_METHOD_OPTIONS,
];

export default function ExpensesScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [range, setRange] = useState<string>(DEFAULT_RANGE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const month = SAMPLE_MONTH;
  const previousMonth = month.subtract(1, "month");

  // Shaped like the API responses: monthly balances, all expense categories,
  // and all expenses (latest first).
  const balances = SAMPLE_MONTHLY_BALANCES;

  const current = findMonth(balances, month);
  const previous = findMonth(balances, previousMonth);
  const monthExpenses = expensesInMonth(SAMPLE_EXPENSES, month);
  const totals = categoryTotals(monthExpenses);
  // Inactive categories only get a chip while this month still uses them.
  const usedIds = new Set(totals.map((c) => c.id));
  const categories = SAMPLE_EXPENSE_CATEGORIES.filter(
    (c) => c.isActive || usedIds.has(c.id),
  );
  const note = monthNote(current, previous);

  // The hero and chips describe the month; the list follows the filters.
  const rangeExpenses = expensesInRange(SAMPLE_EXPENSES, month, range);
  const visibleExpenses = filterExpenses(rangeExpenses, {
    categoryId,
    paymentMethod,
    query,
  });
  const selectedCategory = categories.find((c) => c.id === categoryId);
  const listLabel = activityLabel(
    [
      selectedCategory?.name,
      PAYMENT_OPTIONS.find((o) => o.value === paymentMethod)?.label,
      range === DEFAULT_RANGE
        ? undefined
        : RANGE_OPTIONS.find((o) => o.value === range)?.label,
    ].filter((p): p is string => p != null),
    visibleExpenses.length,
    query.trim() !== "",
  );

  // Pin the month's biggest categories, keeping the usual category order,
  // plus the selected one so the active filter is always visible.
  const pinnedIds = new Set(totals.slice(0, PINNED_CHIPS).map((c) => c.id));
  const chipCategories = categories.filter(
    (c) => pinnedIds.has(c.id) || c.id === categoryId,
  );
  // "More filters" looks selected while a sheet-only filter is on.
  const sheetFiltersOn = paymentMethod != null || range !== DEFAULT_RANGE;
  const filtering = sheetFiltersOn || categoryId != null || query.trim() !== "";
  const clearFilters = () => {
    setQuery("");
    setCategoryId(null);
    setPaymentMethod(null);
    setRange(DEFAULT_RANGE);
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
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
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
            Expenses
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
          A clearer view of your spending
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
            label="Spent this month"
            amount={formatINRString(current?.totalExpenses)}
            comparison={comparisonText(current, previous, previousMonth)}
            addLabel="Add expense"
            variant="spent"
            onAdd={() => router.push("/add-expense")}
          />
        </View>

        {totals.length > 0 && (
          <>
            <View style={styles.categoryBar}>
              <CategoryBar segments={categorySegments(totals)} />
            </View>
            <AireText size={11} color={Aire.muted} style={styles.largest}>
              {`${totals[0].name} is your largest category.`}
            </AireText>
          </>
        )}

        <View style={styles.search}>
          <SearchField
            placeholder="Search expenses"
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <View style={styles.chips}>
          <FilterChip
            label="All"
            selected={categoryId == null}
            onPress={() => setCategoryId(null)}
          />
          {chipCategories.map((c) => (
            <FilterChip
              key={c.id}
              label={chipLabel(c)}
              selected={categoryId === c.id}
              onPress={() => setCategoryId(c.id)}
            />
          ))}
          <FilterChip
            label="More filters ⌄"
            selected={sheetFiltersOn}
            onPress={() => setFiltersOpen(true)}
          />
        </View>

        <AireText
          size={10}
          weight="semibold"
          color={Aire.muted}
          style={styles.activityLabel}
        >
          {listLabel}
        </AireText>
        {SAMPLE_EXPENSES.length === 0 ? (
          <View style={styles.state}>
            <EmptyState
              actionLabel="+ Add an expense"
              onAction={() => router.push("/add-expense")}
            />
          </View>
        ) : visibleExpenses.length === 0 && filtering ? (
          <View style={styles.state}>
            <NoResults onClear={clearFilters} />
          </View>
        ) : (
          <View style={styles.activityCard}>
            {visibleExpenses.length === 0 ? (
              <AireText size={12} color={Aire.muted} style={styles.notice}>
                No expenses recorded in this period.
              </AireText>
            ) : (
              visibleExpenses.map((e) => (
                <TransactionRow
                  key={e.id}
                  direction="out"
                  name={e.title}
                  meta={expenseMeta(e)}
                  amount={`− ${formatINRString(e.amount)}`}
                  onPress={() =>
                    router.push({
                      pathname: "/expense-details/[id]",
                      params: { id: e.id },
                    })
                  }
                />
              ))
            )}
          </View>
        )}

        {note != null && (
          <LinearGradient
            colors={[Aire.heroStart, Aire.heroEnd]}
            style={styles.note}
          >
            <AireText size={13} weight="semibold">
              {note.title}
            </AireText>
            <AireText size={11} color={Aire.muted} style={styles.noteBody}>
              {note.body}
            </AireText>
          </LinearGradient>
        )}
      </ScrollView>

      {filtersOpen && (
        <FilterSheet
          initial={{
            range,
            categoryId: categoryId ?? "",
            paymentMethod: paymentMethod ?? "",
          }}
          rangeOptions={RANGE_OPTIONS}
          categoryOptions={[
            { value: "", label: "All categories" },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
          paymentOptions={PAYMENT_OPTIONS}
          onApply={(f) => {
            setRange(f.range);
            setCategoryId(f.categoryId || null);
            setPaymentMethod(f.paymentMethod || null);
            setFiltersOpen(false);
          }}
          onClose={() => setFiltersOpen(false)}
        />
      )}
    </LinearGradient>
  );
}
