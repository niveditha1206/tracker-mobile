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
  SAMPLE_SAVINGS_CONTRIBUTIONS,
  SAMPLE_SAVINGS_GOALS,
} from "@/screens/savings/sample-data";

import { defaultsFor, savingsFormSchema } from "./form";
import { styles } from "./style";

type Props =
  | { mode: "add"; contributionId?: undefined }
  | { mode: "edit"; contributionId: string };

/** Add savings / Edit savings: one manual contribution towards a goal. */
export default function SavingsFormScreen({ mode, contributionId }: Props) {
  const insets = useSafeAreaInsets();

  // Sample data until the screen is wired to the API.
  const contribution =
    mode === "edit"
      ? SAMPLE_SAVINGS_CONTRIBUTIONS.find((c) => c.id === contributionId)
      : undefined;
  const goalOptions = SAMPLE_SAVINGS_GOALS.map((g) => ({
    value: g.id,
    label: g.name,
  }));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(savingsFormSchema),
    defaultValues: defaultsFor(contribution),
  });

  // Not wired to the API yet: send toSavingsContributionBody(values) to the
  // create (add) or update (edit) endpoint here.
  const [saved, setSaved] = useState(false);
  const onSubmit = handleSubmit(() => setSaved(true));


  const title = mode === "add" ? "Add savings" : "Edit savings";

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

          {mode === "edit" && !contribution ? (
            <AireText size={12} color={Aire.muted} style={styles.missing}>
              This savings entry couldn&apos;t be found.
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
                      caption="A manual entry, not a bank transfer."
                    />
                  )}
                />
              </View>

              <View style={styles.fields}>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="e.g. Monthly contribution"
                      returnKeyType="done"
                      error={errors.name?.message}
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
                  name="goalId"
                  render={({ field: { value, onChange } }) => (
                    <SelectField
                      label="Savings goal"
                      options={goalOptions}
                      value={value}
                      onChange={onChange}
                      placeholder="Choose a goal"
                      error={errors.goalId?.message}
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
              <AireText
                size={12}
                weight="medium"
                color={Aire.muted}
                style={styles.manualNote}
              >
                Savings are recorded manually.
              </AireText>
            </>
          )}
        </ScrollView>

        {(mode === "add" || contribution) && (
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom - 10, 24) },
            ]}
          >
            <PrimaryButton
              label={mode === "add" ? "Add savings" : "Save changes"}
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
