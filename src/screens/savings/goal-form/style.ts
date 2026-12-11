import { StyleSheet } from "react-native";

import { formPageStyles } from "@/components/form/page-styles";
import { Aire } from "@/constants/theme";

export const styles = StyleSheet.create({
  ...formPageStyles,
  // Sits 86px under the last field in the design (node 114:1718).
  deleteRow: {
    marginTop: 86,
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 14,
    paddingRight: 20,
    borderRadius: 14,
    backgroundColor: Aire.surface,
  },
  pressed: { opacity: 0.7 },
});
