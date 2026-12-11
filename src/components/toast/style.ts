import { StyleSheet } from 'react-native';

import { Aire, MaxContentWidth } from '@/constants/theme';

// Geometry from the Figma "Aire / Success notification" (8:1353) and
// "Aire / Error notification" (8:1356).
export const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: 24,
    right: 24,
    alignItems: 'center',
  },
  slot: { width: '100%', maxWidth: MaxContentWidth - 48 },
  toast: {
    borderRadius: 23,
    // Floats over content, so it gets a shadow in both tones.
    boxShadow: Aire.stateShadow,
  },
  success: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 30,
  },
  // Solid white rather than the cards' translucent fill, to stay readable over content.
  error: {
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surface,
    paddingHorizontal: 18,
    paddingTop: 19,
    paddingBottom: 33,
  },
  messageSuccess: { marginTop: 12 },
  messageError: { marginTop: 13 },
});
