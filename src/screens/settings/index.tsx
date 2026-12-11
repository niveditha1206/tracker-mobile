import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { ArrowUpRight } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AireText } from "@/components/dashboard/aire-text";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Dropdown } from "@/components/dropdown";
import { SegmentedControl } from "@/components/segmented-control";
import { SettingsRow } from "@/components/settings/settings-row";
import { Aire, Spacing } from "@/constants/theme";
import { SAMPLE_EXPENSE_CATEGORIES } from "@/screens/expenses/sample-data";
import { getIncomeSources } from "@/services/api/income";

import {
  CURRENCIES,
  DATE_FORMATS,
  SAMPLE_PREFERENCES,
  SAMPLE_PROFILE,
} from "./sample-data";
import { activeCountLabel, splitByActive } from "./selectors";
import { styles } from "./style";

const APPEARANCES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

type Appearance = (typeof APPEARANCES)[number]["value"];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  // TODO: the Aire design is light-only for now, and there's nowhere to save
  // this yet; it resets each time the screen opens.
  const [appearance, setAppearance] = useState<Appearance>("light");
  // TODO: also unsaved for now, and amounts and dates don't follow them yet.
  const [currency, setCurrency] = useState<string>(
    SAMPLE_PREFERENCES.currency,
  );
  const [dateFormat, setDateFormat] = useState<string>(
    SAMPLE_PREFERENCES.dateFormat,
  );

  // Same query as the Income sources screen, so it's usually cached already.
  const sources = useQuery({
    queryKey: ["income-sources"],
    queryFn: getIncomeSources,
  });
  const { active, inactive } = splitByActive(sources.data ?? []);
  const sourcesMeta = sources.isSuccess
    ? activeCountLabel(active.length, inactive.length)
    : sources.isError
      ? "Couldn't load"
      : undefined;

  const profile = SAMPLE_PROFILE;
  // Sample data until there's an expense categories API.
  const categories = splitByActive(SAMPLE_EXPENSE_CATEGORIES);

  return (
    <LinearGradient
      colors={[Aire.bgTop, Aire.bg, Aire.bgBottom]}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + Spacing.five,
          },
        ]}
      >
        <View style={styles.header}>
          <AireText
            size={28}
            weight="semibold"
            tracking={-0.56}
            accessibilityRole="header"
          >
            Settings
          </AireText>
          {/* The same button that opened Settings closes it again. */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close settings"
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.settings,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={require("@/assets/images/dashboard/settings.svg")}
              style={styles.settingsIcon}
            />
          </Pressable>
        </View>
        <AireText
          size={12}
          color={Aire.muted}
          tracking={-0.12}
          style={styles.subtitle}
        >
          Make yourself at home
        </AireText>
        <AireText size={12} color={Aire.muted} style={styles.tagline}>
          A space that feels like you.
        </AireText>

        <View style={styles.profileCard}>
          <AireText size={10} weight="semibold" color={Aire.muted}>
            YOUR PROFILE
          </AireText>
          <AireText
            size={23}
            weight="semibold"
            numberOfLines={1}
            style={styles.profileName}
          >
            {profile.name}
          </AireText>
          <AireText
            size={12}
            color={Aire.muted}
            numberOfLines={1}
            style={styles.profileEmail}
          >
            {profile.email}
          </AireText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
            onPress={() => router.push("/edit-profile")}
            style={({ pressed }) => [
              styles.editProfile,
              pressed && styles.pressed,
            ]}
          >
            <AireText size={12} weight="medium" color={Aire.blue}>
              Edit profile
            </AireText>
            <ArrowUpRight size={16} color={Aire.blue} strokeWidth={1.8} />
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <SectionHeader title="Preferences" />
        </View>
        <View style={styles.card}>
          <Dropdown options={CURRENCIES} value={currency} onChange={setCurrency}>
            {(open) => (
              <SettingsRow label="Currency" value={currency} onPress={open} />
            )}
          </Dropdown>
          <View style={styles.divider} />
          <Dropdown
            options={DATE_FORMATS}
            value={dateFormat}
            onChange={setDateFormat}
          >
            {(open) => (
              <SettingsRow
                label="Date format"
                value={dateFormat}
                onPress={open}
              />
            )}
          </Dropdown>
        </View>

        <View style={styles.appearanceHeader}>
          <SectionHeader title="Appearance" />
        </View>
        <View style={styles.appearance}>
          <SegmentedControl
            variant="subtle"
            options={APPEARANCES}
            value={appearance}
            onChange={setAppearance}
          />
        </View>

        <View style={styles.classificationsHeader}>
          <SectionHeader title="Make it yours" />
        </View>
        <View style={styles.card}>
          <SettingsRow
            label="Expense categories"
            meta={activeCountLabel(
              categories.active.length,
              categories.inactive.length,
            )}
            onPress={() => router.push("/expense-categories")}
          />
          <SettingsRow
            label="Income sources"
            meta={sourcesMeta}
            onPress={() => router.push("/income-sources")}
          />
        </View>
        <AireText size={11} color={Aire.muted} style={styles.footnote}>
          Deactivation keeps your history intact.
        </AireText>

        <View style={styles.reportsCard}>
          <SettingsRow
            label="Monthly reports & exports"
            trailing="external"
            height={50}
            // `navigate` unwinds to the existing tabs screen instead of
            // stacking a second copy on top of Settings.
            onPress={() => router.navigate("/analytics/reports")}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
