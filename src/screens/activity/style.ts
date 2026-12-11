import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

// From the design's "Full activity list" (node 114:1243). AireText uses a 1.35
// line height (the design's text is "normal", ~1.2), so gaps are trimmed.
export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  overview: { marginTop: 27 },
  overviewLine: { marginTop: 3 },
  range: {
    position: "absolute",
    top: 2,
    right: 0,
  },
  days: {
    marginTop: 18,
    gap: 13,
  },
  dayCard: {
    marginTop: 5,
    borderRadius: 19,
    backgroundColor: Aire.surface,
    overflow: "hidden",
  },
  state: { marginTop: 18 },
});
