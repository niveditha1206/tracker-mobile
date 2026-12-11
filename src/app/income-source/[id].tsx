import { useLocalSearchParams } from "expo-router";

import SourceDetailScreen from "@/screens/income/source-detail";

export default function IncomeSourceRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SourceDetailScreen sourceId={id} />;
}
