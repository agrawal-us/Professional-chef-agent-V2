import { View, Text, TouchableOpacity, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography, Radius } from "../../theme";

interface ChipTagProps {
  label: string;
  onRemove?: () => void;
  onPress?: () => void;
  style?: ViewStyle;
}

export function ChipTag({ label, onRemove, onPress, style }: ChipTagProps) {
  const isAddChip = label.startsWith("+");

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      disabled={!onPress && !onRemove}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: isAddChip ? "transparent" : Colors.surface,
          borderRadius: Radius.full,
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderWidth: 1,
          borderColor: isAddChip ? Colors.primary : "#2A2A2A",
          gap: 6,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: Typography.fontFamily.bodyMedium,
          fontSize: 13,
          color: isAddChip ? Colors.primary : Colors.light,
        }}
      >
        {label}
      </Text>
      {onRemove && (
        <TouchableOpacity onPress={onRemove} hitSlop={8}>
          <Ionicons name="close-circle" size={16} color={Colors.muted} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}
