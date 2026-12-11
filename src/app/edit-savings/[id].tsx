import { useLocalSearchParams } from "expo-router";

import SavingsFormScreen from "@/screens/savings/form";

export default function EditSavingsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SavingsFormScreen mode="edit" contributionId={id} />;
}
