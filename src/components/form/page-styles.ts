import { StyleSheet } from "react-native";

import { MaxContentWidth } from "@/constants/theme";

/**
 * Shared by the design's simple form pages (Edit profile, Add / Edit savings
 * goal): a header, a short introduction, fields, and two buttons at the foot.
 * AireText uses a 1.35 line height, so the gaps are trimmed from Figma's to
 * land each line where the design has it.
 */
export const formPageStyles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  intro: { marginTop: 27 },
  introLine: { marginTop: 6 },
  fields: {
    marginTop: 28,
    gap: 20,
  },
  missing: { marginTop: 27 },
  footer: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
    gap: 10,
  },
});
