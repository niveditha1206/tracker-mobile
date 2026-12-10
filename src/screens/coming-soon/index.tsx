import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";

import { styles } from "./style";

/** Temporary screen for tabs whose designs aren't implemented yet. */
export default function ComingSoonScreen({ title }: { title: string }) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[Aire.bgTop, Aire.bg, Aire.bgBottom]}
      locations={[0, 0.5, 1]}
      style={[styles.container, { paddingTop: insets.top + 12 }]}
    >
      <StatusBar style="dark" />
      <AireText size={28} weight="semibold" tracking={-0.56}>
        {title}
      </AireText>
      <AireText size={12} color={Aire.muted} style={styles.subtitle}>
        Coming soon
      </AireText>
    </LinearGradient>
  );
}
