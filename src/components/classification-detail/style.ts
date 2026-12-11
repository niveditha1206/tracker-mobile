import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

// Spacing from the Figma "Aire / Category details" frame (8:1202), trimmed
// for AireText's 1.35 line height.
const button = {
  height: 50,
  borderRadius: 20,
  alignItems: "center",
  justifyContent: "center",
} as const;

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  pressed: { opacity: 0.7 },
  name: { marginTop: 52 },
  status: { marginTop: 15 },
  card: {
    marginTop: 39,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 17,
    paddingTop: 19,
    paddingBottom: 31,
  },
  count: { marginTop: 12 },
  month: { marginTop: 17 },
  cardNote: { marginTop: 36 },
  edit: { ...button, marginTop: 49, backgroundColor: Aire.blue },
  secondary: { ...button, marginTop: 16, backgroundColor: Aire.surface },
  delete: {
    marginTop: 8,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  rules: { marginTop: 59, gap: 8 },
  placeholder: { marginTop: 40, alignItems: "flex-start", gap: 8 },
});
