import { Stack } from "expo-router";

// Reports pushes on top of Analytics inside the tab, so the tab bar stays.
export const unstable_settings = {
  // Opening /analytics/reports directly (e.g. from Settings) still puts
  // Analytics underneath, so Back has somewhere to go.
  anchor: "index",
};

export default function AnalyticsLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
