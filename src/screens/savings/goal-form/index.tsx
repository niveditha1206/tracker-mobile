import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { SecondaryButton } from "@/components/form/secondary-button";
import { TextField } from "@/components/form/text-field";
import { Aire } from "@/constants/theme";
import { displayAmount, sanitizeAmount } from "@/lib/amount";
import { formatINR } from "@/lib/format";
import {
  SAMPLE_SAVINGS_CONTRIBUTIONS,
  SAMPLE_SAVINGS_GOALS,
} from "@/screens/savings/sample-data";
import { goalProgress } from "@/screens/savings/selectors";

import { defaultsFor, goalFormSchema } from "./form";
import { styles } from "./style";

type Props = {
  /** Set to edit an existing goal; leave out to add one. */
  goalId?: string;
};

/**
 * The design's "Add savings goal" and "Edit savings goal" (nodes 114:1244,
 * 114:1245). Goals are managed here, apart from recording contributions.
 */
export default function GoalFormScreen({ goalId }: Props = {}) {
  const insets = useSafeAreaInsets();
  const editing = goalId != null;
  // Sample data until there's a savings goals API.
  const goal = editing
    ? goalProgress(SAMPLE_SAVINGS_GOALS, SAMPLE_SAVINGS_CONTRIBUTIONS).find(
        (g) => g.id === goalId,
      )
    : undefined;
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(goalFormSchema),
    defaultValues: defaultsFor(goal),
  });
  const name = useWatch({ control, name: "name" }).trim();

  // Not wired to the API yet: send toSavingsGoalBody(values) to the create
  // (add) or update (edit) endpoint, then refresh the goals and go back.
  const onSubmit = handleSubmit(() => router.back());

  // Not wired to the API yet: delete the goal, then refresh the goals.
  // Contributions towards it stay in the history.
  const onDelete = () => {
    setConfirmingDelete(false);
    router.back();
  };

  const missing = editing && !goal;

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
          <BackHeader title={editing ? "Edit savings goal" : "Add savings goal"} />

          {missing ? (
            <AireText size={12} color={Aire.muted} style={styles.missing}>
              This savings goal couldn’t be found.
            </AireText>
          ) : (
            <>
              <View style={styles.intro}>
                <AireText size={10} weight="semibold" color={Aire.muted}>
                  MAKING SPACE FOR
                </AireText>
                <AireText
                  size={23}
                  weight="semibold"
                  numberOfLines={1}
                  style={styles.introLine}
                >
                  {name || goal?.name || "A new goal"}
                </AireText>
                <AireText size={12} color={Aire.muted} style={styles.introLine}>
                  {goal
                    ? `${formatINR(goal.saved)} saved of ${formatINR(goal.target)} · ${Math.round(goal.progress * 100)}%`
                    : "Set a target and build towards it at your pace."}
                </AireText>
              </View>

              <View style={styles.fields}>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Goal name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="e.g. A place of your own"
                      autoCapitalize="sentences"
                      autoFocus={!editing}
                      returnKeyType="next"
                      error={errors.name?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="targetAmount"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Target amount · INR"
                      value={displayAmount(value)}
                      onChangeText={(text) => onChange(sanitizeAmount(text))}
                      onBlur={onBlur}
                      placeholder="₹0"
                      keyboardType="decimal-pad"
                      error={errors.targetAmount?.message}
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

              {goal && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setConfirmingDelete(true)}
                  style={({ pressed }) => [
                    styles.deleteRow,
                    pressed && styles.pressed,
                  ]}
                >
                  <AireText size={13} weight="medium" color={Aire.danger}>
                    Delete goal
                  </AireText>
                  <AireText size={20} color={Aire.danger}>
                    ›
                  </AireText>
                </Pressable>
              )}
            </>
          )}
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom - 10, 24) },
          ]}
        >
          {!missing && (
            <PrimaryButton
              label={editing ? "Save changes" : "Add goal"}
              onPress={onSubmit}
            />
          )}
          <SecondaryButton label="Cancel" onPress={() => router.back()} />
        </View>
      </KeyboardAvoidingView>

      {goal && (
        <ConfirmDialog
          visible={confirmingDelete}
          title="Delete this savings goal?"
          titleSize={18}
          subtitle={goal.name}
          message={
            "This removes the goal from your list.\nPast savings entries stay in your history."
          }
          cancelLabel="Keep goal"
          confirmLabel="Delete goal"
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={onDelete}
        />
      )}
    </LinearGradient>
  );
}
