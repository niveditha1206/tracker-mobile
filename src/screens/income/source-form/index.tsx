import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import { ColorSwatches } from "@/components/form/color-swatches";
import { PrimaryButton } from "@/components/form/primary-button";
import { TextField } from "@/components/form/text-field";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { TOASTS, useToast } from "@/components/toast";
import { Aire } from "@/constants/theme";
import {
  createIncomeSources,
  getIncomeSources,
  updateIncomeSources,
} from "@/services/api/income";

import {
  apiMessage,
  DEFAULT_VALUES,
  incomeSourceFormSchema,
  MAX_NAME_LENGTH,
} from "./form";
import { styles } from "./style";

type Props = {
  /** Set to edit an existing source; leave out to create one. */
  sourceId?: string;
};

/**
 * The design's "Aire / Create source" and "Aire / Edit source": name and
 * colour for an income source.
 */
export default function IncomeSourceFormScreen({ sourceId }: Props = {}) {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const showToast = useToast();
  const editing = sourceId != null;

  const sources = useQuery({
    queryKey: ["income-sources"],
    queryFn: getIncomeSources,
    enabled: editing,
  });
  const source = editing
    ? sources.data?.find((s) => s.id === sourceId)
    : undefined;

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(incomeSourceFormSchema),
    defaultValues: DEFAULT_VALUES,
    // Fill in the source being edited once it loads, without wiping edits
    // already typed if the list refetches.
    values: source ? { ...DEFAULT_VALUES, name: source.name } : undefined,
    resetOptions: { keepDirtyValues: true },
  });

  const [saved, setSaved] = useState(false);
  const save = useMutation({
    mutationFn: (name: string) =>
      source
        ? updateIncomeSources(source.id, name, source.isActive)
        : createIncomeSources(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["income-sources"] });
      setSaved(true);
    },
    onError: (error) => {
      const message = apiMessage(error);
      if (message != null) setError("name", { message });
      else showToast(TOASTS.saveFailed);
    },
  });

  // The API has no colour field yet, so only the name is sent.
  const onSubmit = handleSubmit(({ name }) => save.mutate(name));

  if (editing && !source) {
    return (
      <LinearGradient
        colors={[Aire.bgTop, Aire.bg, Aire.bgBottom]}
        locations={[0, 0.5, 1]}
        style={styles.container}
      >
        <StatusBar style="dark" />
        <View style={[styles.content, { paddingTop: insets.top + 17 }]}>
          <BackHeader title="Edit income source" />
          <AireText size={12} color={Aire.muted} style={styles.subtitle}>
            {sources.isPending
              ? "Loading…"
              : sources.isError
                ? "Couldn’t load this source."
                : "This source couldn’t be found."}
          </AireText>
        </View>
      </LinearGradient>
    );
  }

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
          <BackHeader title={editing ? "Edit income source" : "New income source"} />
          <AireText size={12} color={Aire.muted} style={styles.subtitle}>
            Give every new opportunity a place.
          </AireText>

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
                  placeholder="Consulting"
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
              {editing ? "Changes apply everywhere." : "Ready for your next entry."}
            </AireText>
            <AireText size={11} color={Aire.muted} style={styles.noticeBody}>
              {editing
                ? "Changes won’t remove past transactions."
                : "New sources appear in all entry forms."}
            </AireText>
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom - 10, 24) },
          ]}
        >
          <PrimaryButton
            label={editing ? "Save changes" : "Create source"}
            onPress={onSubmit}
            disabled={save.isPending}
          />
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
