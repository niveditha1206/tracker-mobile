import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

const card = {
  borderRadius: 25,
  borderWidth: 1,
  borderColor: Aire.surface,
  backgroundColor: Aire.surfaceCard,
  boxShadow: Aire.cardShadow,
  overflow: "hidden",
} as const;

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
  subtitle: { marginTop: 5 },
  month: { marginTop: 23 },
  hero: { marginTop: 21 },
  trend: { marginTop: 13 },
  sourcesHeader: { marginTop: 30 },
  // Rows sit 2px apart so the translucent card shows through as a divider.
  sourcesCard: {
    ...card,
    marginTop: 17,
    paddingTop: 3,
    paddingBottom: 4,
    gap: 2,
  },
  historyHeader: { marginTop: 35 },
  historyCard: { ...card, marginTop: 18 },
  notice: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
});
