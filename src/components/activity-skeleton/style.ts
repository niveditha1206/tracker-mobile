import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

// Geometry from the Figma "Aire / Loading activity" card (node 8:1321).
export const styles = StyleSheet.create({
  card: {
    borderRadius: 27,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.stateShadow,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 57,
  },
  cardUntitled: { paddingTop: 24, paddingBottom: 24 },
  rows: { gap: 32 },
  rowsTitled: { marginTop: 37 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  details: { flex: 1 },
  name: {
    width: '62%',
    height: 10,
    borderRadius: 5,
    backgroundColor: Aire.silverSolid,
  },
  meta: {
    width: '43%',
    height: 7,
    marginTop: 12,
    borderRadius: 4,
    backgroundColor: Aire.bg,
  },
  amount: {
    width: 75,
    height: 10,
    borderRadius: 5,
    backgroundColor: Aire.silverSolid,
  },
});
