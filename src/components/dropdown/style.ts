import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

/** Space between the trigger and the menu. */
export const MENU_GAP = 4;
/** The menu's right edge sits this far in from the trigger's (342 − 325 in the design). */
export const MENU_INSET = 17;
export const MENU_PADDING = 3;
export const OPTION_HEIGHT = 40;
/** Keeps the menu clear of the screen edges. */
export const SCREEN_MARGIN = 8;

export const styles = StyleSheet.create({
  backdrop: StyleSheet.absoluteFill,
  menu: {
    position: 'absolute',
    minWidth: 132,
    maxWidth: 260,
    padding: MENU_PADDING,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Aire.silverSolid,
    backgroundColor: Aire.surface,
    boxShadow: Aire.menuShadow,
  },
  option: {
    height: OPTION_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  optionSelected: { backgroundColor: Aire.ice },
  pressed: { opacity: 0.7 },
  button: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  buttonBordered: {
    width: 121,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Aire.silverSolid,
    backgroundColor: Aire.surface,
  },
});
