import dayjs from "dayjs";

import type { CashflowPoint } from "@/components/analytics/cashflow-trend";
import type { DropdownOption } from "@/components/dropdown";
import { formatINR } from "@/lib/format";
import { toNumber } from "@/lib/month";
import type { MonthlyBalance } from "@/types/monthly-balances";

export const PERIODS = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "yearly", label: "Yearly" },
] as const;

export type Period = (typeof PERIODS)[number]["value"];

/** Totals for one week, month, quarter or year. */
export type PeriodTotals = {
  /** First day of the period, "YYYY-MM-DD". Weeks start on Monday. */
  start: string;
  income: number;
  outflow: number;
  savings: number;
};

const UNITS: Record<Period, { one: string; many: string }> = {
  weekly: { one: "week", many: "weeks" },
  monthly: { one: "month", many: "months" },
  quarterly: { one: "quarter", many: "quarters" },
  yearly: { one: "year", many: "years" },
};

/** "this week", "this month"… for empty-state copy. */
export const thisPeriod = (period: Period) => `this ${UNITS[period].one}`;

/** How many periods the Cashflow trend shows. */
export const TREND_LENGTHS = [6, 3] as const;
export type TrendLength = (typeof TREND_LENGTHS)[number];

/** "6 weeks", "3 weeks"… */
export function trendLengthOptions(
  period: Period,
): DropdownOption<TrendLength>[] {
  return TREND_LENGTHS.map((n) => ({
    value: n,
    label: `${n} ${UNITS[period].many}`,
  }));
}

const quarter = (start: string) => Math.floor(dayjs(start).month() / 3) + 1;

/** The trend's axis label: "16 Nov", "Nov", "Q3 '26" or "2026". */
function axisLabel(period: Period, start: string): string {
  const d = dayjs(start);
  switch (period) {
    case "weekly":
      return d.format("D MMM");
    case "monthly":
      return d.format("MMM");
    case "quarterly":
      return `Q${quarter(start)} '${d.format("YY")}`;
    case "yearly":
      return d.format("YYYY");
  }
}

/** "16–22 Nov", or "26 Oct–1 Nov" across a month boundary. */
function weekRange(start: string): string {
  const from = dayjs(start);
  const to = from.add(6, "day");
  return from.month() === to.month()
    ? `${from.format("D")}–${to.format("D MMM")}`
    : `${from.format("D MMM")}–${to.format("D MMM")}`;
}

const quarterName = (start: string) =>
  `Q${quarter(start)} ${dayjs(start).format("YYYY")}`;

/**
 * The hero badge's text after the percentage: "16–22 Nov • vs prior week",
 * "vs October", "Q3 2026 • vs Q2 2026" or "2026 YTD • vs 2025 YTD".
 */
export function comparisonLabel(
  period: Period,
  current: PeriodTotals,
  previous: PeriodTotals,
): string {
  switch (period) {
    case "weekly":
      return `${weekRange(current.start)} • vs prior week`;
    case "monthly":
      return `vs ${dayjs(previous.start).format("MMMM")}`;
    case "quarterly":
      return `${quarterName(current.start)} • vs ${quarterName(previous.start)}`;
    case "yearly":
      // The latest year is still running, so both sides are year to date.
      return `${dayjs(current.start).format("YYYY")} YTD • vs ${dayjs(previous.start).format("YYYY")} YTD`;
  }
}

export const netOf = (t: PeriodTotals | undefined) =>
  (t?.income ?? 0) - (t?.outflow ?? 0);

export type Change = { percent: number; rising: boolean };

/**
 * How net cashflow moved since the previous period, or undefined when that
 * was zero or negative (a percentage of that means nothing).
 */
export function cashflowChange(
  current: PeriodTotals | undefined,
  previous: PeriodTotals | undefined,
): Change | undefined {
  const before = netOf(previous);
  if (!current || before <= 0) return undefined;
  const percent = ((netOf(current) - before) / before) * 100;
  return { percent: Math.abs(percent), rising: percent >= 0 };
}

/** The last `count` periods as trend bars, oldest first. */
export function trendPoints(
  period: Period,
  series: PeriodTotals[],
  count: number,
): CashflowPoint[] {
  return series.slice(-count).map((t) => ({
    key: `${period}-${t.start}`,
    label: axisLabel(period, t.start),
    income: t.income,
    outflow: t.outflow,
  }));
}

/** Monthly balances as period totals for the `count` months ending at `month`. */
export function monthlyTotals(
  balances: MonthlyBalance[],
  month: dayjs.Dayjs,
  count: number,
): PeriodTotals[] {
  return Array.from({ length: count }, (_, i) => {
    const m = month.subtract(count - 1 - i, "month");
    const b = balances.find((x) => x.month.slice(0, 7) === m.format("YYYY-MM"));
    return {
      start: m.format("YYYY-MM-01"),
      income: toNumber(b?.totalIncome),
      outflow: toNumber(b?.totalExpenses),
      savings: toNumber(b?.savings),
    };
  });
}

/** "half", "a third"… when the share is close to one, otherwise undefined. */
function friendlyShare(share: number): string | undefined {
  const fractions: [number, string][] = [
    [1 / 2, "half"],
    [1 / 3, "a third"],
    [1 / 4, "a quarter"],
  ];
  return fractions.find(([f]) => Math.abs(share - f) < 0.005)?.[1];
}

const percentOf = (part: number, whole: number) =>
  `${((part / whole) * 100).toFixed(1)}%`;

/** "₹9,000 more than", "₹2,000 less than" or "about the same as". */
function difference(now: number, before: number): string {
  const diff = Math.round(now - before);
  if (diff === 0) return "about the same as";
  return `${formatINR(Math.abs(diff))} ${diff > 0 ? "more" : "less"} than`;
}

/**
 * The Smart Insight card's copy for each period, as in the designs, or
 * undefined when there's no income to measure savings against.
 */
export function savingsInsight(
  period: Period,
  current: PeriodTotals | undefined,
  previous: PeriodTotals | undefined,
): { title: string; body?: string } | undefined {
  if (!current || current.income <= 0) return undefined;
  const { savings, income } = current;
  const saved = formatINR(savings);

  switch (period) {
    case "weekly": {
      if (savings <= 0)
        return { title: "Nothing set aside this week yet." };
      const share = friendlyShare(savings / income);
      return {
        title: `You set aside ${saved} this week.`,
        body: `That’s ${share ?? percentOf(savings, income)} of this week’s income.`,
      };
    }
    case "monthly": {
      const name = dayjs(current.start).format("MMMM");
      const title =
        savings > 0
          ? `You set aside ${percentOf(savings, income)} of ${name} income.`
          : `Nothing set aside from ${name} income yet.`;
      if (!previous) return { title };
      const before = dayjs(previous.start).format("MMMM");
      return { title, body: `That’s ${difference(savings, previous.savings)} ${before}.` };
    }
    case "quarterly": {
      const name = `Q${quarter(current.start)}`;
      const title =
        savings > 0
          ? `You set aside ${saved} in ${name}.`
          : `Nothing set aside in ${name} yet.`;
      if (!previous) return { title };
      return {
        title,
        body: `That’s ${difference(savings, previous.savings)} in Q${quarter(previous.start)}.`,
      };
    }
    case "yearly": {
      const year = dayjs(current.start).format("YYYY");
      if (savings <= 0) return { title: `Nothing set aside in ${year} yet.` };
      return {
        title: `You set aside ${saved} in ${year} so far.`,
        body: `That’s ${percentOf(savings, income)} of your year-to-date income.`,
      };
    }
  }
}
