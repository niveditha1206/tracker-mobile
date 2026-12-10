import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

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
  subtitle: { marginTop: 29 },
  name: { marginTop: 57 },
  hint: { marginTop: 17 },
  colorLabel: { marginTop: 49 },
  colors: {
    marginTop: 20,
    flexDirection: "row",
    gap: 18,
  },
  swatch: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  notice: {
    marginTop: 48,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 17,
    paddingTop: 19,
    paddingBottom: 29,
  },
  noticeBody: { marginTop: 12 },
  footer: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
  },
});
