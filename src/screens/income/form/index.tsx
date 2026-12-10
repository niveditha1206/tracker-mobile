import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { AireText } from "@/components/dashboard/aire-text";
import { DateField } from "@/components/form/date-field";
import { PrimaryButton } from "@/components/form/primary-button";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { Aire } from "@/constants/theme";
import { formatINRString } from "@/lib/format";
import {
  SAMPLE_INCOME_SOURCES,
  SAMPLE_INCOME_TRANSACTIONS,
} from "@/screens/income/sample-data";

import {
  defaultsFor,
  displayAmount,
  incomeFormSchema,
  sanitizeAmount,
} from "./form";
import { styles } from "./style";

type Props =
  | { mode: "add"; transactionId?: undefined }
  | { mode: "edit"; transactionId: string };

/** Add income / Edit income. Fields match the income-transactions API. */
export default function IncomeFormScreen({ mode, transactionId }: Props) {
  const insets = useSafeAreaInsets();

  // Sample data until the screen is wired to the API.
  const transaction =
    mode === "edit"
      ? SAMPLE_INCOME_TRANSACTIONS.find((t) => t.id === transactionId)
      : undefined;
  // The API only accepts active sources; keep the entry's current one listed.
  const sourceOptions = SAMPLE_INCOME_SOURCES.filter(
    (s) => s.isActive || s.id === transaction?.incomeSourceId,
  ).map((s) => ({ value: s.id, label: s.name }));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(incomeFormSchema),
    defaultValues: defaultsFor(transaction),
  });

  // Not wired to the API yet: send toIncomeTransactionBody(values) to
  // POST /api/income-transactions (add) or PATCH /api/income-transactions/:id
  // (edit) here.
  const onSubmit = handleSubmit(() => router.back());

  const [confirmingDelete, setConfirmingDelete] = useState(false);
  // Not wired to the API yet: call DELETE /api/income-transactions/:id here.
  const onDelete = () => {
    setConfirmingDelete(false);
    router.back();
  };

  const title = mode === "add" ? "Add income" : "Edit income";

  return (
    <LinearGradient
      colors={[Aire.bgTop, Aire.bg, Aire.bgBottom]}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + 17 },
          ]}
        >
          <BackHeader
            title={title}
            action={
              transaction && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Delete income"
                  hitSlop={12}
                  onPress={() => setConfirmingDelete(true)}
                  style={({ pressed }) => pressed && styles.pressed}
                >
                  <AireText size={13} weight="medium" color={Aire.danger}>
                    Delete
                  </AireText>
                </Pressable>
              )
            }
          />

          {mode === "edit" && !transaction ? (
            <AireText size={12} color={Aire.muted} style={styles.missing}>
              This income entry couldn&apos;t be found.
            </AireText>
          ) : (
            <>
              <AireText
                size={10}
                weight="semibold"
                color={Aire.muted}
                style={styles.amountLabel}
              >
                AMOUNT · INR
              </AireText>
              <Controller
                control={control}
                name="amount"
                render={({ field: { value, onChange, onBlur } }) => (
                  <TextInput
                    accessibilityLabel="Amount in rupees"
                    value={displayAmount(value)}
                    onChangeText={(text) => onChange(sanitizeAmount(text))}
                    onBlur={onBlur}
                    placeholder="₹0"
                    placeholderTextColor={Aire.muted}
                    keyboardType="decimal-pad"
                    autoFocus={mode === "add"}
                    style={styles.amountInput}
                  />
                )}
              />
              {errors.amount && (
                <AireText
                  size={11}
                  color={Aire.coral}
                  style={styles.amountError}
                >
                  {errors.amount.message}
                </AireText>
              )}
              <AireText size={12} color={Aire.muted} style={styles.caption}>
                Every detail stays in your control.
              </AireText>

              <View style={styles.fields}>
                <Controller
                  control={control}
                  name="transactionDate"
                  render={({ field: { value, onChange } }) => (
                    <DateField
                      label="Date"
                      value={value}
                      onChange={onChange}
                      error={errors.transactionDate?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="incomeSourceId"
                  render={({ field: { value, onChange } }) => (
                    <SelectField
                      label="Income source"
                      options={sourceOptions}
                      value={value}
                      onChange={onChange}
                      placeholder="Choose a source"
                      error={errors.incomeSourceId?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="notes"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Notes (optional)"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="Add a note"
                      returnKeyType="done"
                      error={errors.notes?.message}
                    />
                  )}
                />
              </View>

              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => router.push("/new-income-source")}
                style={({ pressed }) => [
                  styles.addSource,
                  pressed && styles.pressed,
                ]}
              >
                <AireText size={12} weight="medium" color={Aire.blue}>
                  + Add a new income source
                </AireText>
              </Pressable>
            </>
          )}
        </ScrollView>

        {(mode === "add" || transaction) && (
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom - 10, 24) },
            ]}
          >
            <PrimaryButton
              label={mode === "add" ? "Add income" : "Save changes"}
              onPress={onSubmit}
            />
          </View>
        )}
      </KeyboardAvoidingView>

      {transaction && (
        <ConfirmDialog
          visible={confirmingDelete}
          title="Delete this income?"
          subtitle={`${transaction.notes?.trim() || transaction.incomeSource.name} · ${formatINRString(transaction.amount)}`}
          message="This removes the entry and updates your balance. This can’t be undone."
          cancelLabel="Keep income"
          confirmLabel="Delete income"
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={onDelete}
        />
      )}
    </LinearGradient>
  );
}
