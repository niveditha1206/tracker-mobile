import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Controller, useForm, useWatch } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackHeader } from "@/components/back-header";
import { AireText } from "@/components/dashboard/aire-text";
import { PrimaryButton } from "@/components/form/primary-button";
import { SecondaryButton } from "@/components/form/secondary-button";
import { TextField } from "@/components/form/text-field";
import { Aire } from "@/constants/theme";
import { SAMPLE_PROFILE } from "@/screens/settings/sample-data";

import { profileFormSchema } from "./form";
import { styles } from "./style";

/** The design's "Edit profile" (node 114:1242): name and email. */
export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const profile = SAMPLE_PROFILE;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(profileFormSchema),
    defaultValues: profile,
  });
  const name = useWatch({ control, name: "name" });

  // Not wired to an API yet: save the profile here before going back.
  const onSubmit = handleSubmit(() => router.back());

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
          <BackHeader title="Edit profile" />

          <View style={styles.intro}>
            <AireText size={10} weight="semibold" color={Aire.muted}>
              YOUR PROFILE
            </AireText>
            <AireText
              size={23}
              weight="semibold"
              numberOfLines={1}
              style={styles.introLine}
            >
              {name.trim() || profile.name}
            </AireText>
            <AireText size={12} color={Aire.muted} style={styles.introLine}>
              Update the name and email on your profile.
            </AireText>
          </View>

          <View style={styles.fields}>
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange, onBlur } }) => (
                <TextField
                  label="Full name"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  autoCapitalize="words"
                  autoComplete="name"
                  textContentType="name"
                  returnKeyType="next"
                  error={errors.name?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field: { value, onChange, onBlur } }) => (
                <TextField
                  label="Email address"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  returnKeyType="done"
                  onSubmitEditing={() => onSubmit()}
                  error={errors.email?.message}
                />
              )}
            />
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom - 10, 24) },
          ]}
        >
          <PrimaryButton label="Save changes" onPress={onSubmit} />
          <SecondaryButton label="Cancel" onPress={() => router.back()} />
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
