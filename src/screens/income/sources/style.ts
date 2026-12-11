import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  pressed: { opacity: 0.7 },
  subtitle: { marginTop: 29 },
  loading: { marginTop: 40 },
  status: { marginTop: 40, alignItems: "flex-start", gap: 8 },
  activeLabel: { marginTop: 40 },
  activeCard: {
    marginTop: 17,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    overflow: "hidden",
  },
  activeRow: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 21,
  },
  // Sits level with the name rather than the row's centre, as in the design.
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 16,
    marginBottom: 8,
  },
  details: { flex: 1 },
  meta: { marginTop: 6 },
  empty: { paddingHorizontal: 16, paddingVertical: 20 },
  inactiveLabel: { marginTop: 52 },
  inactiveList: { marginTop: 16, gap: 10 },
  inactiveCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    backgroundColor: Aire.surface,
    paddingLeft: 18,
    paddingRight: 32,
    paddingTop: 13,
    paddingBottom: 15,
  },
  footnote: { marginTop: 38 },
  footer: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
  },
});
