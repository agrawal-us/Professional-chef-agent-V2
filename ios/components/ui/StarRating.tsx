import { View, TouchableOpacity, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../theme";

interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: number;
  style?: ViewStyle;
}

export function StarRating({
  value,
  onChange,
  readonly = false,
  size = 20,
  style,
}: StarRatingProps) {
  return (
    <View style={[{ flexDirection: "row", gap: 2 }, style]}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = value >= star;
        const halfFilled = !filled && value >= star - 0.5;

        return (
          <TouchableOpacity
            key={star}
            onPress={() => !readonly && onChange?.(star)}
            disabled={readonly}
            activeOpacity={0.7}
            hitSlop={4}
          >
            <Ionicons
              name={
                filled ? "star" : halfFilled ? "star-half" : "star-outline"
              }
              size={size}
              color={filled || halfFilled ? Colors.accent : Colors.muted}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
