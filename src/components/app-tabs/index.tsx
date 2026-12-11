import { Image, type ImageSource } from 'expo-image';
import type { Href } from 'expo-router';
import {
  TabList,
  type TabListProps,
  TabSlot,
  TabTrigger,
  type TabTriggerSlotProps,
  Tabs,
} from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { TAB_BAR_CONTENT_HEIGHT, TAB_BAR_MIN_BOTTOM, styles } from './style';

const TABS = [
  {
    name: 'overview',
    // `as Href`: on Windows the typed-routes generator emits "/index" instead
    // of "/" for (tabs)/index.tsx (it strips "/index" before normalising "\").
    href: '/' as Href,
    label: 'Overview',
    icon: require('@/assets/images/tabs/overview.svg'),
  },
  {
    name: 'expenses',
    href: '/expenses',
    label: 'Expenses',
    icon: require('@/assets/images/tabs/expenses.svg'),
  },
  {
    name: 'income',
    href: '/income',
    label: 'Income',
    icon: require('@/assets/images/tabs/income.svg'),
  },
  {
    name: 'savings',
    href: '/savings',
    label: 'Savings',
    icon: require('@/assets/images/tabs/savings.svg'),
  },
  {
    name: 'analytics',
    href: '/analytics',
    label: 'Analytics',
    icon: require('@/assets/images/tabs/analytics.svg'),
    // Analytics has its own stack (Reports); switching to the tab returns to its top.
    resetOnFocus: true,
  },
] as const;

/** Total height the tab bar covers at the bottom of the screen. */
export function useTabBarHeight() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_CONTENT_HEIGHT + Math.max(insets.bottom, TAB_BAR_MIN_BOTTOM);
}

export default function AppTabs() {
  return (
    <Tabs style={styles.root}>
      <TabSlot style={styles.slot} />
      <TabList asChild>
        <TabBar>
          {TABS.map((tab) => (
            <TabTrigger
              key={tab.name}
              name={tab.name}
              href={tab.href}
              resetOnFocus={'resetOnFocus' in tab && tab.resetOnFocus}
              asChild>
              <TabButton label={tab.label} icon={tab.icon} />
            </TabTrigger>
          ))}
        </TabBar>
      </TabList>
    </Tabs>
  );
}

function TabBar(props: TabListProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      {...props}
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, TAB_BAR_MIN_BOTTOM) }]}
    />
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    label: string;
    icon: ImageSource;
  };

function TabButton({ label, icon, isFocused, ...props }: TabButtonProps) {
  const color = isFocused ? Aire.blue : Aire.muted;
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      accessibilityLabel={label}
      style={styles.item}>
      <Image source={icon} tintColor={color} style={styles.icon} />
      <AireText
        size={10}
        weight={isFocused ? 'semibold' : 'regular'}
        color={color}
        numberOfLines={1}
        style={styles.label}>
        {label}
      </AireText>
      {isFocused && <View style={styles.marker} />}
    </Pressable>
  );
}
