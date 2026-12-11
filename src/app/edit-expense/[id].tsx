import { useLocalSearchParams } from "expo-router";

import ExpenseFormScreen from "@/screens/expenses/form";

export default function EditExpenseRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExpenseFormScreen mode="edit" expenseId={id} />;
}
