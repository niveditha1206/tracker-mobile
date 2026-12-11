import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

// Geometry from the Figma "Aire / Empty activity" card (node 8:1315).
export const styles = StyleSheet.create({
  card: {
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.stateShadow,
    paddingHorizontal: 22,
    paddingTop: 46,
    paddingBottom: 41,
  },
  message: { marginTop: 21 },
  button: {
    marginTop: 62,
    height: 50,
    borderRadius: 20,
    backgroundColor: Aire.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
