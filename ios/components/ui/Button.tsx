import { TouchableOpacity, Text, ActivityIndicator, View, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography, Radius } from "../../theme";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  style?: ViewStyle;
}

const VARIANT_STYLES: Record<
  Variant,
  { bg: string; border?: string; text: string }
> = {
  primary: { bg: Colors.primary, text: Colors.light },
  secondary: { bg: "transparent", border: Colors.secondary, text: Colors.secondary },
  ghost: { bg: "transparent", text: Colors.muted },
};

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  icon,
  style,
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const vs = VARIANT_STYLES[variant];
  const isDisabled = disabled || loading;

  return (
    <AnimatedTouchable
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={1}
      onPressIn={() => {
        scale.value = withSpring(0.97, { damping: 15 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15 });
      }}
      style={[
        {
          backgroundColor: vs.bg,
          borderWidth: vs.border ? 1.5 : 0,
          borderColor: vs.border,
          borderRadius: Radius.md,
          paddingVertical: 14,
          paddingHorizontal: 20,
          alignItems: "center",
          justifyContent: "center",
          opacity: isDisabled ? 0.5 : 1,
          marginVertical: 4,
        },
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={vs.text} />
      ) : (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          {icon && <Ionicons name={icon} size={18} color={vs.text} />}
          <Text
            style={{
              fontFamily: Typography.fontFamily.bodyMedium,
              fontSize: 15,
              color: vs.text,
            }}
          >
            {label}
          </Text>
        </View>
      )}
    </AnimatedTouchable>
  );
}
