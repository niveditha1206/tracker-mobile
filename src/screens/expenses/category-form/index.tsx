import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { ColorSwatches } from "@/components/form/color-swatches";
import { PrimaryButton } from "@/components/form/primary-button";
import { TextField } from "@/components/form/text-field";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { Aire } from "@/constants/theme";
import { SAMPLE_EXPENSE_CATEGORIES } from "@/screens/expenses/sample-data";

import { categoryFormSchema, DEFAULT_VALUES, MAX_NAME_LENGTH } from "./form";
import { styles } from "./style";

type Props = {
  /** Set to edit an existing category; leave out to create one. */
  categoryId?: string;
};

/** The design's "New category" / "Edit category": name and colour. */
export default function CategoryFormScreen({ categoryId }: Props = {}) {
  const insets = useSafeAreaInsets();
  const editing = categoryId != null;
  // Sample data until there's an expense categories API.
  const category = editing
    ? SAMPLE_EXPENSE_CATEGORIES.find((c) => c.id === categoryId)
    : undefined;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // Every other category's name is taken; keeping its own name is fine.
    resolver: yupResolver(
      categoryFormSchema(
        SAMPLE_EXPENSE_CATEGORIES.filter((c) => c.id !== categoryId).map(
          (c) => c.name,
        ),
      ),
    ),
    defaultValues: category
      ? { ...DEFAULT_VALUES, name: category.name }
      : DEFAULT_VALUES,
  });

  // Not wired to the API yet: create or update the category here, then
  // refresh the category list and go back.
  const [saved, setSaved] = useState(false);
  const onSubmit = handleSubmit(() => setSaved(true));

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
          <BackHeader title={editing ? "Edit category" : "New category"} />
          <AireText size={12} color={Aire.muted} style={styles.subtitle}>
            Make room for your kind of spending.
          </AireText>

          {editing && !category ? (
            <AireText size={12} color={Aire.muted} style={styles.hint}>
              This category couldn’t be found.
            </AireText>
          ) : (
            <>
              <View style={styles.name}>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <TextField
                      label="Name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="Wellness"
                      maxLength={MAX_NAME_LENGTH}
                      autoCapitalize="words"
                      returnKeyType="done"
                      onSubmitEditing={() => onSubmit()}
                      error={errors.name?.message}
                    />
                  )}
                />
              </View>
              {errors.name == null && (
                <AireText size={11} color={Aire.muted} style={styles.hint}>
                  {`A unique name, up to ${MAX_NAME_LENGTH} characters.`}
                </AireText>
              )}

              <AireText
                size={10}
                weight="semibold"
                color={Aire.muted}
                style={styles.colorLabel}
              >
                COLOR
              </AireText>
              <Controller
                control={control}
                name="color"
                render={({ field: { value, onChange } }) => (
                  <View style={styles.colors}>
                    <ColorSwatches value={value} onChange={onChange} />
                  </View>
                )}
              />

              <View style={styles.notice}>
                <AireText size={14} weight="medium">
                  {editing
                    ? "Changes apply everywhere."
                    : "Ready for your next entry."}
                </AireText>
                <AireText
                  size={11}
                  color={Aire.muted}
                  style={styles.noticeBody}
                >
                  {editing
                    ? "Changes won’t remove past transactions."
                    : "New categories appear in all entry forms."}
                </AireText>
              </View>
            </>
          )}
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom - 10, 24) },
          ]}
        >
          {(!editing || category) && (
            <PrimaryButton
              label={editing ? "Save changes" : "Create category"}
              onPress={onSubmit}
            />
          )}
        </View>
      </KeyboardAvoidingView>

      <NoticeSheet
        visible={saved}
        {...NOTICES.done}
        onDone={() => {
          setSaved(false);
          router.back();
        }}
      />
    </LinearGradient>
  );
}
