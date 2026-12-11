import dayjs, { type Dayjs } from "dayjs";

import type { MonthlyBalance } from "@/types/monthly-balances";

/**
 * "YYYY-MM" of an ISO date from the API. Dates are stored at UTC midnight, so
 * reading the prefix avoids shifting them into the previous day/month in
 * time zones behind UTC.
 */
export const monthKeyOf = (iso: string) => iso.slice(0, 7);

/** A decimal string from the API as a number, or 0 when missing/invalid. */
export const toNumber = (value: string | undefined) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

export function findMonth(
  balances: MonthlyBalance[] | undefined,
  month: Dayjs,
): MonthlyBalance | undefined {
  const key = month.format("YYYY-MM");
  return balances?.find((b) => monthKeyOf(b.month) === key);
}

/** "18 Nov" for a stored transaction date. */
export function formatTransactionDay(iso: string): string {
  return dayjs(iso.slice(0, 10)).format("DD MMM");
}

/** "22 Nov 2026" for a stored transaction date. */
export function formatFullDay(iso: string): string {
  return dayjs(iso.slice(0, 10)).format("DD MMM YYYY");
}
