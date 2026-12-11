import type { Activity } from './recent-activity';
import type { DailySpend } from './spending-trend';

// Placeholder data matching the Figma design. Replace with API data once
// daily-spending and transactions endpoints exist.

export const SAMPLE_DAILY_SPEND: DailySpend[] = [
  { day: 16, amount: 1620 },
  { day: 17, amount: 3460 },
  { day: 18, amount: 2470 },
  { day: 19, amount: 1360 },
  { day: 20, amount: 4770 },
  { day: 21, amount: 2020 },
  { day: 22, amount: 900 },
];

// Ids match the Expenses and Income tabs' sample entries, so a tap opens
// the same detail screen.
export const SAMPLE_ACTIVITY: Activity[] = [
  {
    id: 'ex-15',
    name: 'Weekly groceries',
    meta: 'Food & dining · Today',
    amount: 2450,
    type: 'expense',
  },
  {
    id: 'tx-2',
    name: 'Monthly salary',
    meta: 'Income · 01 Nov',
    amount: 150000,
    type: 'income',
  },
];
