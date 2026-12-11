import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

// Spacing from the Figma "Aire / Expense detail" frame (8:823), trimmed for
// AireText's 1.35 line height.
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
  kind: { marginTop: 44 },
  amount: { marginTop: 20 },
  title: { marginTop: 13 },
  subtitle: { marginTop: 8 },
  card: {
    marginTop: 41,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 17,
    paddingTop: 19,
    paddingBottom: 37,
    gap: 29,
  },
  rowValue: { marginTop: 5 },
  notesLabel: { marginTop: 34 },
  notes: { marginTop: 10 },
  missing: { marginTop: 27 },
  footer: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  delete: {
    marginTop: 16,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
