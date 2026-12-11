import dayjs, { type Dayjs } from "dayjs";

import { formatINRString } from "@/lib/format";
import type { ExpenseTransaction } from "@/types/expenses";
import type { IncomeTransaction } from "@/types/income";
import type { SavingsContribution } from "@/types/savings";

export type ActivityKind = "expense" | "income" | "savings";

/** One row of the list: an expense, income or savings entry. */
export type ActivityEntry = {
  id: string;
  kind: ActivityKind;
  /** "YYYY-MM-DD" (stored at UTC midnight, so read from the prefix). */
  day: string;
  createdAt: string;
  name: string;
  meta: string;
  /** Already formatted: "− ₹2,450", "+ ₹30,000" or "₹10,000". */
  amount: string;
};

const dayOf = (iso: string) => iso.slice(0, 10);

/** Every entry, latest first; same-day entries by when they were added. */
export function activityFeed(
  expenses: ExpenseTransaction[],
  income: IncomeTransaction[],
  savings: SavingsContribution[],
): ActivityEntry[] {
  const entries: ActivityEntry[] = [
    ...expenses.map((e) => ({
      id: e.id,
      kind: "expense" as const,
      day: dayOf(e.transactionDate),
      createdAt: e.createdAt,
      name: e.title,
      meta: `${e.category.name} · ${e.paymentMethod ?? "Expense"}`,
      amount: `− ${formatINRString(e.amount)}`,
    })),
    ...income.map((t) => ({
      id: t.id,
      kind: "income" as const,
      day: dayOf(t.transactionDate),
      createdAt: t.createdAt,
      name: t.notes?.trim() || t.incomeSource.name,
      meta: `${t.incomeSource.name} · Income`,
      amount: `+ ${formatINRString(t.amount)}`,
    })),
    ...savings.map((c) => ({
      id: c.id,
      kind: "savings" as const,
      day: dayOf(c.transactionDate),
      createdAt: c.createdAt,
      name: c.name,
      meta: "Savings · Manual entry",
      amount: formatINRString(c.amount),
    })),
  ];
  return entries.sort(
    (a, b) =>
      b.day.localeCompare(a.day) || b.createdAt.localeCompare(a.createdAt),
  );
}

export const ACTIVITY_RANGES = [
  { value: "this-month", label: "This month" },
  { value: "last-7-days", label: "Last 7 days" },
] as const;

export type ActivityRange = (typeof ACTIVITY_RANGES)[number]["value"];

/** First and last day of the range, "YYYY-MM-DD", counting back from today. */
function bounds(range: ActivityRange, today: Dayjs): [string, string] {
  const from =
    range === "last-7-days" ? today.subtract(6, "day") : today.startOf("month");
  return [from.format("YYYY-MM-DD"), today.format("YYYY-MM-DD")];
}

export function entriesInRange(
  entries: ActivityEntry[],
  range: ActivityRange,
  today: Dayjs,
): ActivityEntry[] {
  const [from, to] = bounds(range, today);
  return entries.filter((e) => e.day >= from && e.day <= to);
}

/** The eyebrow over the list: "NOVEMBER 2026" or "16–22 NOV 2026". */
export function rangeTitle(range: ActivityRange, today: Dayjs): string {
  if (range === "this-month") return today.format("MMMM YYYY").toUpperCase();
  const from = today.subtract(6, "day");
  const start = from.month() === today.month() ? from.format("D") : from.format("D MMM");
  return `${start}–${today.format("D MMM YYYY")}`.toUpperCase();
}

export type ActivityDay = { day: string; label: string; entries: ActivityEntry[] };

/** Consecutive entries grouped by day, labelled "22 Nov · Sunday". */
export function groupByDay(entries: ActivityEntry[]): ActivityDay[] {
  const days: ActivityDay[] = [];
  for (const entry of entries) {
    const last = days.at(-1);
    if (last?.day === entry.day) last.entries.push(entry);
    else
      days.push({
        day: entry.day,
        label: dayjs(entry.day).format("DD MMM · dddd"),
        entries: [entry],
      });
  }
  return days;
}
