import { useState } from "react";
import {
  TextInput,
  View,
  TextInputProps,
  ViewStyle,
  Pressable,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography, Radius, Duration } from "../../theme";

interface InputProps extends TextInputProps {
  leftIcon?: React.ComponentProps<typeof Ionicons>["name"];
  rightIcon?: React.ComponentProps<typeof Ionicons>["name"];
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
}

const AnimatedView = Animated.createAnimatedComponent(View);

export function Input({
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  style,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const focusAnim = useSharedValue(0);

  const borderStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      focusAnim.value,
      [0, 1],
      ["#2A2A2A", Colors.primary]
    ),
  }));

  return (
    <AnimatedView
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: Colors.surface,
          borderRadius: Radius.md,
          borderWidth: 1.5,
          paddingHorizontal: 14,
          height: 50,
        },
        borderStyle,
        containerStyle,
      ]}
    >
      {leftIcon && (
        <Ionicons
          name={leftIcon}
          size={18}
          color={focused ? Colors.primary : Colors.muted}
          style={{ marginRight: 10 }}
        />
      )}
      <TextInput
        placeholderTextColor={Colors.muted}
        onFocus={() => {
          setFocused(true);
          focusAnim.value = withTiming(1, { duration: Duration.normal });
        }}
        onBlur={() => {
          setFocused(false);
          focusAnim.value = withTiming(0, { duration: Duration.normal });
        }}
        style={[
          {
            flex: 1,
            fontFamily: Typography.fontFamily.body,
            fontSize: 15,
            color: Colors.light,
          },
          style,
        ]}
        {...props}
      />
      {rightIcon && (
        <Pressable onPress={onRightIconPress}>
          <Ionicons name={rightIcon} size={18} color={Colors.muted} />
        </Pressable>
      )}
    </AnimatedView>
  );
}
