import { View, Text, ViewStyle } from "react-native";
import { Colors, Typography, Radius } from "../../theme";

type Variant = "success" | "warning" | "error" | "info";

interface BadgeProps {
  label: string;
  variant?: Variant;
  style?: ViewStyle;
}

const VARIANT_COLORS: Record<Variant, { bg: string; text: string }> = {
  success: { bg: `${Colors.success}20`, text: Colors.success },
  warning: { bg: `${Colors.warning}20`, text: Colors.warning },
  error: { bg: `${Colors.error}20`, text: Colors.error },
  info: { bg: `${Colors.info}20`, text: Colors.info },
};

export function Badge({ label, variant = "info", style }: BadgeProps) {
  const { bg, text } = VARIANT_COLORS[variant];

  return (
    <View
      style={[
        {
          backgroundColor: bg,
          borderRadius: Radius.full,
          paddingHorizontal: 10,
          paddingVertical: 3,
          alignSelf: "flex-start",
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: Typography.fontFamily.bodyMedium,
          fontSize: 11,
          color: text,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
