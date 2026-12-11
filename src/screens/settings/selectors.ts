/** "5 active · 1 inactive", or just "5 active" when nothing is switched off. */
export function activeCountLabel(active: number, inactive: number): string {
  return inactive > 0
    ? `${active} active · ${inactive} inactive`
    : `${active} active`;
}

export { splitByActive } from "@/screens/income/sources/selectors";
