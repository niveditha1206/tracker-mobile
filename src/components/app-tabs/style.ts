import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

/** Height of the tab row (top padding + items), excluding the bottom safe area. */
export const TAB_BAR_CONTENT_HEIGHT = 66;
/** Bottom padding used when the device has no home-indicator inset. */
export const TAB_BAR_MIN_BOTTOM = 22;

export const styles = StyleSheet.create({
  root: { flex: 1 },
  slot: { flex: 1 },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    paddingTop: 4,
    backgroundColor: Aire.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    boxShadow: '0px -3px 10px 0px rgba(89, 89, 140, 0.08)',
  },
  item: {
    flex: 1,
    height: 62,
    alignItems: 'center',
  },
  icon: {
    width: 22,
    height: 22,
    marginTop: 8,
  },
  label: {
    marginTop: 13,
    textAlign: 'center',
  },
  marker: {
    position: 'absolute',
    top: 59,
    width: 20,
    height: 2,
    borderRadius: 1,
    backgroundColor: Aire.blue,
  },
});
