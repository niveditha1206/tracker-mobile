import { StyleSheet } from "react-native";

import { Aire, InterFont, MaxContentWidth } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  pressed: { opacity: 0.7 },
  amountLabel: { marginTop: 27 },
  amountInput: {
    marginTop: 16,
    height: 62,
    padding: 0,
    fontFamily: InterFont.medium,
    fontSize: 46,
    letterSpacing: -0.92,
    color: Aire.text,
    includeFontPadding: false,
  },
  amountError: { marginTop: 4 },
  caption: { marginTop: 7 },
  fields: {
    marginTop: 31,
    gap: 20,
  },
  addSource: {
    marginTop: 31,
    alignSelf: "flex-start",
    paddingVertical: 4,
  },
  footer: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  missing: { marginTop: 27 },
});
