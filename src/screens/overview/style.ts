import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settings: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Aire.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsIcon: { width: 20, height: 20 },
  pressed: { opacity: 0.7 },
  subtitle: { marginTop: 7 },
  // Hugs the label so the month menu opens under it.
  month: { marginTop: 23, alignSelf: "flex-start" },
  balance: { marginTop: 21 },
  quickActions: { marginTop: 24 },
  movement: { marginTop: 29 },
  trend: { marginTop: 42 },
  activity: { marginTop: 30 },
});
