import { ChevronDown } from 'lucide-react-native';
import { type ComponentRef, type ReactNode, useState } from 'react';
import {
  Modal,
  Pressable,
  type StyleProp,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { MENU_GAP, MENU_INSET, MENU_PADDING, OPTION_HEIGHT, SCREEN_MARGIN, styles } from './style';

export type DropdownOption<T extends string | number> = { value: T; label: string };

type Anchor = { x: number; y: number; width: number; height: number };

type Props<T extends string | number> = {
  options: readonly DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Renders the trigger; call `open` from its onPress. */
  children: (open: () => void) => ReactNode;
  /** `right` lines the menu up under the trigger's right side (the design's default). */
  align?: 'left' | 'right';
  /** Style for the wrapper that's measured to place the menu. */
  style?: StyleProp<ViewStyle>;
};

/**
 * The design's dropdown menu (Aire · Mobile flows, node 114:1950): a small
 * card of options just under its trigger, with the current one on an ice
 * background. Picking an option closes it; tapping outside closes it and
 * keeps the current selection.
 */
export function Dropdown<T extends string | number>({
  options,
  value,
  onChange,
  children,
  align = 'right',
  style,
}: Props<T>) {
  // Held in state (via a callback ref) so the trigger can be measured from
  // the render-prop's handlers.
  const [anchorView, setAnchorView] = useState<ComponentRef<typeof View> | null>(null);
  const [anchor, setAnchor] = useState<Anchor>();
  const screen = useWindowDimensions();

  const open = () =>
    anchorView?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  const close = () => setAnchor(undefined);

  let position: ViewStyle | undefined;
  if (anchor) {
    const menuHeight = options.length * OPTION_HEIGHT + MENU_PADDING * 2 + 2;
    const below = anchor.y + anchor.height + MENU_GAP;
    // Open upwards when there isn't room below (e.g. a row near the bottom).
    const vertical =
      below + menuHeight > screen.height - SCREEN_MARGIN
        ? { bottom: screen.height - anchor.y + MENU_GAP }
        : { top: below };
    const horizontal =
      align === 'left'
        ? { left: Math.max(SCREEN_MARGIN, anchor.x) }
        : {
            right: Math.max(SCREEN_MARGIN, screen.width - (anchor.x + anchor.width) + MENU_INSET),
          };
    position = { ...vertical, ...horizontal };
  }

  return (
    <View ref={setAnchorView} collapsable={false} style={style}>
      {children(open)}
      <Modal
        visible={anchor != null}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={close}>
        <Pressable accessibilityLabel="Close menu" style={styles.backdrop} onPress={close} />
        <View accessibilityViewIsModal accessibilityRole="menu" style={[styles.menu, position]}>
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="menuitem"
                accessibilityState={{ selected }}
                onPress={() => {
                  close();
                  if (!selected) onChange(option.value);
                }}
                style={({ pressed }) => [
                  styles.option,
                  selected && styles.optionSelected,
                  pressed && styles.pressed,
                ]}>
                <AireText size={12} weight={selected ? 'semibold' : 'regular'} numberOfLines={1}>
                  {option.label}
                </AireText>
              </Pressable>
            );
          })}
        </View>
      </Modal>
    </View>
  );
}

type ButtonProps = {
  label: string;
  /** What the menu chooses, for screen readers, e.g. "Date range". */
  accessibilityLabel: string;
  onPress: () => void;
  /** The white, outlined 121 × 36 version (Full activity list's "Date range"). */
  bordered?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** A dropdown trigger: the current choice in grey and a blue ⌄. */
export function DropdownButton({ label, accessibilityLabel, onPress, bordered, style }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${accessibilityLabel}: ${label}`}
      accessibilityHint="Opens a menu"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        bordered && styles.buttonBordered,
        pressed && styles.pressed,
        style,
      ]}>
      <AireText size={11} weight="medium" color={Aire.muted} numberOfLines={1}>
        {label}
      </AireText>
      <ChevronDown size={14} color={Aire.blue} strokeWidth={2} />
    </Pressable>
  );
}
