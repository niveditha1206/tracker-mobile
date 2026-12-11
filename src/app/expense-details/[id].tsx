import { useLocalSearchParams } from "expo-router";

import ExpenseDetailScreen from "@/screens/expenses/detail";

export default function ExpenseDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExpenseDetailScreen expenseId={id} />;
}
