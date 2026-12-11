import { useLocalSearchParams } from "expo-router";

import IncomeDetailScreen from "@/screens/income/detail";

export default function IncomeDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <IncomeDetailScreen transactionId={id} />;
}
