import { useLocalSearchParams } from "expo-router";

import CategoryDetailScreen from "@/screens/expenses/category-detail";

export default function ExpenseCategoryRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CategoryDetailScreen categoryId={id} />;
}
