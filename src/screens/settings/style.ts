import { StyleSheet } from "react-native";

import { Aire, MaxContentWidth } from "@/constants/theme";

const card = {
  borderRadius: 25,
  borderWidth: 1,
  borderColor: Aire.surface,
  backgroundColor: Aire.surfaceCard,
  boxShadow: Aire.cardShadow,
  overflow: "hidden",
} as const;

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  settings: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Aire.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsIcon: { width: 20, height: 20 },
  pressed: { opacity: 0.7 },
  subtitle: { marginTop: 7 },
  tagline: { marginTop: 23 },
  profileCard: {
    ...card,
    borderRadius: 27,
    marginTop: 21,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  profileName: { marginTop: 15 },
  profileEmail: { marginTop: 10 },
  editProfile: {
    marginTop: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  sectionHeader: { marginTop: 32 },
  appearanceHeader: { marginTop: 35 },
  classificationsHeader: { marginTop: 36 },
  card: { ...card, marginTop: 18 },
  divider: {
    height: 1,
    marginHorizontal: 16,
    backgroundColor: Aire.bg,
  },
  appearance: { marginTop: 17 },
  footnote: { marginTop: 24 },
  // A plain white pill, without the cards' border and shadow.
  reportsCard: {
    marginTop: 32,
    borderRadius: 22,
    backgroundColor: Aire.surface,
    overflow: "hidden",
  },
});
