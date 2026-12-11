import { MenuView } from '@expo/ui/community/menu';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AireText } from '@/components/dashboard/aire-text';
import { Aire } from '@/constants/theme';

export type FilterOption = { value: string; label: string };

export type ExpenseFilters = {
  range: string;
  /** Empty string means all categories. */
  categoryId: string;
  /** Empty string means all payment methods. */
  paymentMethod: string;
};

type Props = {
  /** The filters in effect when the sheet opened; edits stay local until Show results. */
  initial: ExpenseFilters;
  rangeOptions: FilterOption[];
  /** Should start with an "All categories" option whose value is "". */
  categoryOptions: FilterOption[];
  /** Should start with an "All payment methods" option whose value is "". */
  paymentOptions: FilterOption[];
  onApply: (filters: ExpenseFilters) => void;
  onClose: () => void;
};

/**
 * The design's "Aire / Filter expenses" card (8:2541): date range, category
 * and payment method, applied together with Show results. Mount it to open it.
 */
export function FilterSheet({
  initial,
  rangeOptions,
  categoryOptions,
  paymentOptions,
  onApply,
  onClose,
}: Props) {
  const [draft, setDraft] = useState(initial);
  const set = (key: keyof ExpenseFilters) => (value: string) =>
    setDraft((d) => ({ ...d, [key]: value }));

  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <Pressable accessibilityLabel="Close filters" style={styles.backdrop} onPress={onClose}>
        {/* Stop taps on the card from reaching the backdrop. */}
        <Pressable accessibilityViewIsModal style={styles.card}>
          <AireText size={21} weight="semibold" accessibilityRole="header">
            Make it easier to find.
          </AireText>

          <Selection
            label="Date range"
            options={rangeOptions}
            value={draft.range}
            onChange={set('range')}
            first
          />
          <Selection
            label="Category"
            options={categoryOptions}
            value={draft.categoryId}
            onChange={set('categoryId')}
          />
          <Selection
            label="Payment method"
            options={paymentOptions}
            value={draft.paymentMethod}
            onChange={set('paymentMethod')}
          />

          <Pressable
            accessibilityRole="button"
            onPress={() => onApply(draft)}
            style={({ pressed }) => [styles.apply, pressed && styles.pressed]}>
            <AireText size={13} weight="semibold" color={Aire.surface}>
              Show results
            </AireText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Selection({
  label,
  options,
  value,
  onChange,
  first,
}: {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  first?: boolean;
}) {
  const selected = options.find((o) => o.value === value) ?? options[0];
  return (
    <View style={first ? styles.firstField : styles.field}>
      <AireText size={12} color={Aire.muted}>
        {label}
      </AireText>
      <MenuView
        actions={options.map((o) => ({
          // Menu ids can't be empty, so "" (the "All …" option) gets a stand-in.
          id: o.value || ALL,
          title: o.label,
          state: o.value === value ? 'on' : 'off',
        }))}
        onPressAction={({ nativeEvent }) =>
          onChange(nativeEvent.event === ALL ? '' : nativeEvent.event)
        }>
        {/* MenuView handles the tap itself, so the trigger is a plain View. */}
        <View
          accessible
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${selected?.label ?? ''}`}
          style={styles.box}>
          <AireText size={13} numberOfLines={1}>
            {`${selected?.label ?? ''}   ⌄`}
          </AireText>
        </View>
      </MenuView>
    </View>
  );
}

const ALL = '__all__';

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(10, 16, 36, 0.3)',
  },
  // 380 × 500 in the design, with 23px padding.
  card: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Aire.surface,
    backgroundColor: Aire.surfaceCard,
    boxShadow: Aire.cardShadow,
    paddingHorizontal: 23,
    paddingTop: 22,
    paddingBottom: 50,
  },
  // Gaps trimmed for AireText's 1.35 line height so labels land at y=92/186/280.
  firstField: { marginTop: 41 },
  field: { marginTop: 20 },
  box: {
    marginTop: 12,
    height: 46,
    borderRadius: 18,
    backgroundColor: Aire.bg,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  apply: {
    marginTop: 46,
    height: 50,
    borderRadius: 20,
    backgroundColor: Aire.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
