import { View, Text, ViewStyle } from "react-native";
import { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Colors, Typography, Radius, Duration } from "../../theme";

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  style?: ViewStyle;
}

export function ProgressBar({ current, total, label, style }: ProgressBarProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(current / total, {
      duration: Duration.slow,
    });
  }, [current, total]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <View style={style}>
      {label && (
        <View className="flex-row justify-between mb-2">
          <Text
            style={{
              fontFamily: Typography.fontFamily.bodyMedium,
              fontSize: 12,
              color: Colors.muted,
            }}
          >
            {label}
          </Text>
          <Text
            style={{
              fontFamily: Typography.fontFamily.bodyMedium,
              fontSize: 12,
              color: Colors.primary,
            }}
          >
            {Math.round((current / total) * 100)}%
          </Text>
        </View>
      )}
      <View
        style={{
          height: 6,
          backgroundColor: "#2A2A2A",
          borderRadius: Radius.full,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={[
            {
              height: "100%",
              backgroundColor: Colors.primary,
              borderRadius: Radius.full,
            },
            fillStyle,
          ]}
        />
      </View>
    </View>
  );
}
