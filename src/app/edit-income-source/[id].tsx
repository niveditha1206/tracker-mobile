import { useLocalSearchParams } from "expo-router";

import IncomeSourceFormScreen from "@/screens/income/source-form";

export default function EditIncomeSourceRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <IncomeSourceFormScreen sourceId={id} />;
}
