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
