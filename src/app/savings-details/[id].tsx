import { useLocalSearchParams } from "expo-router";

import SavingsDetailScreen from "@/screens/savings/detail";

export default function SavingsDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SavingsDetailScreen contributionId={id} />;
}
