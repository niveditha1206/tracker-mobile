import { Text, type TextProps } from "react-native";

import { Aire, InterFont } from "@/constants/theme";

type AireTextProps = TextProps & {
  size: number;
  weight?: keyof typeof InterFont;
  color?: string;
  /** Letter spacing in px. */
  tracking?: number;
};

/** Inter text with the design's 1.35 line height. */
export function AireText({
  size,
  weight = "regular",
  color = Aire.text,
  tracking,
  style,
  ...rest
}: AireTextProps) {
  return (
    <Text
      style={[
        {
          fontFamily: InterFont[weight],
          fontSize: size,
          lineHeight: Math.round(size * 1.35),
          letterSpacing: tracking,
          color,
          // Android pads custom fonts with extra ascent/descent space, which
          // throws off vertical alignment against the design's line heights.
          includeFontPadding: false,
        },
        style,
      ]}
      {...rest}
    />
  );
}
