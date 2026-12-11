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
  month: { marginTop: 23 },
  hero: { marginTop: 10 },
  categoryBar: { marginTop: 16 },
  largest: { marginTop: 18 },
  search: { marginTop: 14 },
  chips: {
    marginTop: 17,
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 12,
    rowGap: 8,
  },
  activityLabel: { marginTop: 30 },
  state: { marginTop: 14 },
  activityCard: {
    marginTop: 14,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    overflow: "hidden",
  },
  notice: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  note: {
    marginTop: 25,
    borderRadius: 23,
    paddingHorizontal: 18,
    paddingTop: 17,
    paddingBottom: 23,
  },
  noteBody: { marginTop: 9 },
});
