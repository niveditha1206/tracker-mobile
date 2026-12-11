import { StyleSheet } from "react-native";

import { MaxContentWidth } from "@/constants/theme";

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
  amount: { marginTop: 27 },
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
