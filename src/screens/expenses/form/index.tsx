import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { AmountField } from "@/components/form/amount-field";
import { DateField } from "@/components/form/date-field";
import { PrimaryButton } from "@/components/form/primary-button";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { Aire } from "@/constants/theme";
import {
  SAMPLE_EXPENSE_CATEGORIES,
  SAMPLE_EXPENSES,
} from "@/screens/expenses/sample-data";

import { defaultsFor, expenseFormSchema, PAYMENT_METHOD_OPTIONS } from "./form";
import { styles } from "./style";

type Props =
  | { mode: "add"; expenseId?: undefined }
  | { mode: "edit"; expenseId: string };

/** Add expense / Edit expense. */
export default function ExpenseFormScreen({ mode, expenseId }: Props) {
  const insets = useSafeAreaInsets();

  // Sample data until the screen is wired to the API.
  const expense =
    mode === "edit"
      ? SAMPLE_EXPENSES.find((e) => e.id === expenseId)
      : undefined;
  // Inactive categories are hidden from new entries; keep the entry's own listed.
  const categoryOptions = SAMPLE_EXPENSE_CATEGORIES.filter(
    (c) => c.isActive || c.id === expense?.categoryId,
  ).map((c) => ({ value: c.id, label: c.name }));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(expenseFormSchema),
    defaultValues: defaultsFor(expense),
  });

  // Not wired to the API yet: send toExpenseTransactionBody(values) to the
  // create (add) or update (edit) endpoint here.
  const [saved, setSaved] = useState(false);
  const onSubmit = handleSubmit(() => setSaved(true));


  const title = mode === "add" ? "Add expense" : "Edit expense";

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
          <BackHeader title={title} />

          {mode === "edit" && !expense ? (
            <AireText size={12} color={Aire.muted} style={styles.missing}>
              This expense couldn&apos;t be found.
            </AireText>
          ) : (
            <>
              <View style={styles.amount}>
                <Controller
                  control={control}
                  name="amount"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <AmountField
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                      error={errors.amount?.message}
                      autoFocus={mode === "add"}
                      caption="Every detail stays in your control."
                    />
                  )}
                />
              </View>

              <View style={styles.fields}>
                <Controller
                  control={control}
                  name="title"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="e.g. Bookshop visit"
                      returnKeyType="done"
                      error={errors.title?.message}
                    />
                  )}
                />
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
                  name="categoryId"
                  render={({ field: { value, onChange } }) => (
                    <SelectField
                      label="Category"
                      options={categoryOptions}
                      value={value}
                      onChange={onChange}
                      placeholder="Choose a category"
                      error={errors.categoryId?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="paymentMethod"
                  render={({ field: { value, onChange } }) => (
                    <SelectField
                      label="Payment method"
                      options={PAYMENT_METHOD_OPTIONS}
                      value={value}
                      onChange={onChange}
                      error={errors.paymentMethod?.message}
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
            </>
          )}
        </ScrollView>

        {(mode === "add" || expense) && (
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom - 10, 24) },
            ]}
          >
            <PrimaryButton
              label={mode === "add" ? "Add expense" : "Save changes"}
              onPress={onSubmit}
            />
          </View>
        )}
      </KeyboardAvoidingView>

      <NoticeSheet
        visible={saved}
        {...NOTICES.saved}
        onDone={() => {
          setSaved(false);
          router.back();
        }}
      />
    </LinearGradient>
  );
}
