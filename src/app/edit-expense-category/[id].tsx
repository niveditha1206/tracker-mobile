import { useLocalSearchParams } from "expo-router";

import CategoryFormScreen from "@/screens/expenses/category-form";

export default function EditExpenseCategoryRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CategoryFormScreen categoryId={id} />;
}
