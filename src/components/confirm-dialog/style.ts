import { StyleSheet } from 'react-native';

import { Aire } from '@/constants/theme';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(10, 16, 36, 0.3)',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 21,
    paddingTop: 24,
    paddingBottom: 29,
  },
  subtitle: { marginTop: 21 },
  message: {
    marginTop: 12,
    // Wraps the message onto two lines, as in the design.
    maxWidth: 220,
    lineHeight: 21,
  },
  messageFree: { maxWidth: undefined },
  cancel: {
    marginTop: 34,
    height: 44,
    borderRadius: 19,
    backgroundColor: Aire.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirm: {
    marginTop: 11,
    height: 48,
    borderRadius: 19,
    backgroundColor: Aire.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmPrimary: { backgroundColor: Aire.blue },
  pressed: { opacity: 0.7 },
});
