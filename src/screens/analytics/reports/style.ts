import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

const card = {
  borderRadius: 25,
  borderWidth: 1,
  borderColor: Aire.surface,
  backgroundColor: Aire.surfaceCard,
  boxShadow: Aire.cardShadow,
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
  monthSelect: { marginTop: 38 },
  headline: { marginTop: 31 },
  headlineSubtitle: { marginTop: 8 },
  comparisonCard: {
    ...card,
    borderRadius: 27,
    marginTop: 26,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionHeader: { marginTop: 34 },
  categoryCard: {
    ...card,
    marginTop: 19,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 19,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  categoryName: { flex: 1 },
  notice: { paddingVertical: 2 },
  exportTitle: { marginTop: 13 },
  exportSubtitle: { marginTop: 8 },
  exportButtons: {
    marginTop: 13,
    flexDirection: "row",
    gap: 12,
  },
});
