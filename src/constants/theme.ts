/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** "Aire" palette from the Expense Figma file (Overview dashboard). Light only. */
export const Aire = {
  text: '#0A1024',
  muted: '#626C85',
  blue: '#4B7FCD',
  green: '#299977',
  coral: '#DC8790',
  lavender: '#A085CE',
  danger: '#AC4058',
  surface: '#FFFFFF',
  surfaceSoft: 'rgba(255, 255, 255, 0.7)',
  surfaceCard: 'rgba(255, 255, 255, 0.86)',
  bgTop: '#E7EDFF',
  bg: '#F1F2FC',
  bgBottom: '#FAEFF6',
  heroStart: '#DCE7FF',
  heroEnd: '#CDDDFB',
  ice: '#DCE6FF',
  mint: '#E5F3EE',
  blush: '#FAE9EF',
  paleLavender: '#EAE5F6',
  /** Form input background and border. */
  input: 'rgba(255, 255, 255, 0.9)',
  silver: 'rgba(220, 221, 237, 0.6)',
  /** Solid "aire/silver": skeleton bars and the grey colour swatch. */
  silverSolid: '#DCDDED',
  cardShadow: '0px 5px 20px 0px rgba(82, 79, 135, 0.07)',
  heroShadow: '0px 5px 16px 0px rgba(77, 102, 171, 0.07)',
  /** The Analytics cards' lighter shadow. */
  softShadow: '0px 4px 18px 0px rgba(92, 82, 145, 0.06)',
  /** Empty, loading and notification cards. */
  stateShadow: '0px 5px 10px 0px rgba(82, 79, 135, 0.07)',
  /** Dropdown menus. */
  menuShadow: '0px 4px 12px 0px rgba(10, 15, 36, 0.12)',
} as const;

/** Font family names registered by `useFonts` in the root layout. */
export const InterFont = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
} as const;

export const MaxContentWidth = 800;
