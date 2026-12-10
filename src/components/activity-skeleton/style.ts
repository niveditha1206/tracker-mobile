import { StyleSheet } from "react-native";

import { Aire } from "@/constants/theme";

export const styles = StyleSheet.create({
  card: {
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: "0px 5px 10px 0px rgba(82, 79, 135, 0.07)",
    paddingTop: 21,
    paddingLeft: 23,
    paddingRight: 25,
    paddingBottom: 58,
  },
  // Title line ends at 45; the first row starts at 82.
  rows: { marginTop: 37, gap: 32 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  // Lets the name bar shrink on narrow screens instead of meeting the amount.
  details: { flexShrink: 1, marginRight: 16 },
  name: {
    width: 174,
    maxWidth: "100%",
    height: 10,
    borderRadius: 5,
    backgroundColor: Aire.silverSolid,
  },
  meta: {
    marginTop: 12,
    width: 120,
    height: 7,
    borderRadius: 4,
    backgroundColor: Aire.bg,
  },
  amount: {
    width: 75,
    height: 10,
    borderRadius: 5,
    backgroundColor: Aire.silverSolid,
  },
});
