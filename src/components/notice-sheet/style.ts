import { StyleSheet } from "react-native";

import { Aire } from "@/constants/theme";

// From the Figma "Aire / Saved notification" card (8:1378, 342 × 202).
export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "rgba(10, 16, 36, 0.3)",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 21,
    paddingTop: 23,
    paddingBottom: 26,
  },
  message: { marginTop: 22 },
  done: {
    marginTop: 37,
    height: 48,
    borderRadius: 20,
    backgroundColor: Aire.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
});
