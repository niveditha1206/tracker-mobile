import { useLocalSearchParams } from "expo-router";

import GoalFormScreen from "@/screens/savings/goal-form";

export default function EditSavingsGoalRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <GoalFormScreen goalId={id} />;
}
