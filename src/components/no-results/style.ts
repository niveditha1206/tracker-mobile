import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

// Geometry from the Figma "Aire / No search results" card (node 8:1359).
export const styles = StyleSheet.create({
  card: {
    minHeight: 232,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.stateShadow,
    paddingHorizontal: 22,
    paddingTop: 30,
    paddingBottom: 22,
  },
  message: { marginTop: 25 },
  clear: { marginTop: 42, alignSelf: 'flex-start' },
  pressed: { opacity: 0.7 },
});
