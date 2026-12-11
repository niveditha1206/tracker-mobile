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
  subtitle: { marginTop: 7 },
  hero: { marginTop: 38 },
  addButton: { marginTop: 24 },
  goalsHeader: { marginTop: 33 },
  goalsCard: {
    ...card,
    marginTop: 19,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 22,
    gap: 36,
  },
  contributionsHeader: { marginTop: 34 },
  contributionsCard: { ...card, marginTop: 18 },
  contributionsState: { marginTop: 18 },
  notice: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  // Inside the goals card, which already has its own padding.
  goalsNotice: { paddingVertical: 2 },
  footer: { marginTop: 31 },
});
