import { LinearGradient } from 'expo-linear-gradient';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

import { styles } from './style';

export type ToastContent = {
  /** `success` is the design's "Aire / Success notification"; `error` its "Error notification". */
  tone: 'success' | 'error';
  title: string;
  message?: string;
};

/** Copy for the toasts the app shows, in the design's voice. */
export const TOASTS = {
  reactivated: {
    tone: 'success',
    title: 'Reactivated, and all set.',
    message: 'It appears in new entries again.',
  },
  saveFailed: {
    tone: 'error',
    title: 'Couldn’t save just yet.',
    message: 'Check your connection. Your details are kept.',
  },
  deleteFailed: {
    tone: 'error',
    title: 'Couldn’t delete just yet.',
    message: 'Check your connection and try again.',
  },
} as const satisfies Record<string, ToastContent>;

const VISIBLE_MS = 4000;

const ShowToast = createContext<(toast: ToastContent) => void>(() => {});

/** Shows a toast at the top of the screen; it hides itself after a few seconds. */
export function useToast() {
  return useContext(ShowToast);
}

/** Wraps the app so any screen can call `useToast()`. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastContent & { id: number }) | null>(null);

  useEffect(() => {
    if (toast == null) return;
    AccessibilityInfo.announceForAccessibility(
      [toast.title, toast.message].filter(Boolean).join('. '),
    );
    const timer = setTimeout(() => setToast(null), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ShowToast.Provider value={(next) => setToast({ ...next, id: Date.now() })}>
      {children}
      {toast != null && (
        <ToastView key={toast.id} toast={toast} onDismiss={() => setToast(null)} />
      )}
    </ShowToast.Provider>
  );
}

function ToastView({ toast, onDismiss }: { toast: ToastContent; onDismiss: () => void }) {
  const insets = useSafeAreaInsets();
  const success = toast.tone === 'success';

  const body = (
    <>
      <AireText size={15} weight="semibold" color={success ? Aire.text : Aire.danger}>
        {success ? `✓  ${toast.title}` : toast.title}
      </AireText>
      {toast.message != null && (
        <AireText
          size={success ? 12 : 11}
          color={Aire.muted}
          style={success ? styles.messageSuccess : styles.messageError}>
          {toast.message}
        </AireText>
      )}
    </>
  );

  return (
    <View pointerEvents="box-none" style={[styles.host, { top: insets.top + 8 }]}>
      <Animated.View entering={FadeInUp} exiting={FadeOutUp} style={styles.slot}>
        <Pressable
          accessibilityRole="alert"
          accessibilityHint="Dismisses this message"
          onPress={onDismiss}>
          {success ? (
            <LinearGradient colors={[Aire.heroStart, Aire.heroEnd]} style={[styles.toast, styles.success]}>
              {body}
            </LinearGradient>
          ) : (
            <View style={[styles.toast, styles.error]}>{body}</View>
          )}
        </Pressable>
      </Animated.View>
    </View>
  );
}
