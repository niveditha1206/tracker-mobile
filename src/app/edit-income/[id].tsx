import { useLocalSearchParams } from "expo-router";

import IncomeFormScreen from "@/screens/income/form";

export default function EditIncomeRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <IncomeFormScreen mode="edit" transactionId={id} />;
}
