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
    alignItems: "flex-start",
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
  periods: { marginTop: 23 },
  hero: { marginTop: 16 },
  flows: {
    marginTop: 16,
    flexDirection: "row",
    gap: 12,
  },
  trend: { marginTop: 16 },
  // The 36px-tall trigger overhangs the 22px title row instead of pushing the
  // legend down, and reaches to the card's edge for an easier tap.
  trendRange: { marginVertical: -7, marginRight: -12 },
  breakdownCard: {
    marginTop: 16,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surface,
    boxShadow: Aire.softShadow,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
  },
  breakdownChart: { marginTop: 17 },
  insight: { marginTop: 16 },
  reports: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
});
