import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { TextField } from "@/components/form/text-field";
import { Aire } from "@/constants/theme";
import { createIncomeSources } from "@/services/api/income";

import {
  DEFAULT_VALUES,
  errorMessage,
  incomeSourceFormSchema,
  MAX_NAME_LENGTH,
  SOURCE_COLORS,
} from "./form";
import { styles } from "./style";

/** The design's "Aire / Create source": name and colour for a new income source. */
export default function IncomeSourceFormScreen() {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(incomeSourceFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const create = useMutation({
    mutationFn: createIncomeSources,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["income-sources"] });
      router.back();
    },
    onError: (error) => setError("name", { message: errorMessage(error) }),
  });

  // The API has no colour field yet, so only the name is sent.
  const onSubmit = handleSubmit(({ name }) => create.mutate(name));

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
          <BackHeader title="New income source" />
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
              <View accessibilityRole="radiogroup" style={styles.colors}>
                {SOURCE_COLORS.map((option) => {
                  const selected = option.key === value;
                  return (
                    <Pressable
                      key={option.key}
                      accessibilityRole="radio"
                      accessibilityLabel={option.label}
                      accessibilityState={{ checked: selected }}
                      hitSlop={4}
                      onPress={() => onChange(option.key)}
                      style={({ pressed }) => [
                        styles.swatch,
                        { backgroundColor: option.color },
                        pressed && styles.pressed,
                      ]}
                    >
                      {selected && (
                        <AireText
                          size={18}
                          weight="semibold"
                          // White is unreadable on the light silver swatch.
                          color={
                            option.key === "silver" ? Aire.text : Aire.surface
                          }
                        >
                          ✓
                        </AireText>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            )}
          />

          <View style={styles.notice}>
            <AireText size={14} weight="medium">
              Ready for your next entry.
            </AireText>
            <AireText size={11} color={Aire.muted} style={styles.noticeBody}>
              New sources appear in all entry forms.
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
            label="Create source"
            onPress={onSubmit}
            disabled={create.isPending}
          />
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
