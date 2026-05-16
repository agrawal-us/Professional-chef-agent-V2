import { View, ViewStyle } from "react-native";
import { Colors, Radius, Shadow } from "../../theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
}

export function Card({ children, style, elevated = false }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: Colors.surface,
          borderRadius: Radius.lg,
          padding: 16,
          borderWidth: 1,
          borderColor: "#2A2A2A",
          ...(elevated ? Shadow.md : {}),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
