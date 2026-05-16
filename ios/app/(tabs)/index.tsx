import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography } from "../../theme";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-6">
          <Text
            style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 13 }}
            className="text-muted mb-1"
          >
            Good evening, Chef
          </Text>
          <Text
            style={{
              fontFamily: Typography.fontFamily.heading,
              fontSize: Typography.fontSize.h2,
            }}
            className="text-light"
          >
            What are we{"\n"}cooking today?
          </Text>
        </View>

        {/* Quick Action */}
        <View className="mx-5 mb-6">
          <TouchableOpacity
            activeOpacity={0.85}
            className="rounded-xl overflow-hidden"
            style={{ backgroundColor: Colors.primary }}
          >
            <View className="flex-row items-center justify-between px-5 py-4">
              <View>
                <Text
                  style={{ fontFamily: Typography.fontFamily.bodyBold, fontSize: 16 }}
                  className="text-light mb-0.5"
                >
                  Scan Ingredients
                </Text>
                <Text
                  style={{ fontFamily: Typography.fontFamily.body, fontSize: 13 }}
                  className="text-light opacity-80"
                >
                  Let Claude suggest a recipe
                </Text>
              </View>
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
              >
                <Ionicons name="camera" size={22} color={Colors.light} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Featured Recipe */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between px-5 mb-3">
            <Text
              style={{ fontFamily: Typography.fontFamily.heading, fontSize: 18 }}
              className="text-light"
            >
              Featured Recipe
            </Text>
            <TouchableOpacity>
              <Text
                style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 13 }}
                className="text-primary"
              >
                See all
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 8 }}
          >
            {FEATURED_RECIPES.map((r) => (
              <Card key={r.id} style={{ width: 240, marginRight: 12 }}>
                <View
                  className="h-32 rounded-lg mb-3 items-center justify-center"
                  style={{ backgroundColor: Colors.dark }}
                >
                  <Ionicons name="restaurant" size={40} color={Colors.muted} />
                </View>
                <Text
                  style={{ fontFamily: Typography.fontFamily.heading, fontSize: 15 }}
                  className="text-light mb-1"
                  numberOfLines={1}
                >
                  {r.title}
                </Text>
                <View className="flex-row items-center gap-x-2">
                  <Badge variant="success" label={r.difficulty} />
                  <Text
                    style={{ fontFamily: Typography.fontFamily.body, fontSize: 12 }}
                    className="text-muted"
                  >
                    {r.cookTime} min
                  </Text>
                </View>
              </Card>
            ))}
          </ScrollView>
        </View>

        {/* Chef Tip */}
        <View className="mx-5">
          <Card>
            <View className="flex-row items-start gap-x-3">
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: `${Colors.primary}20` }}
              >
                <Ionicons name="bulb" size={20} color={Colors.primary} />
              </View>
              <View className="flex-1">
                <Text
                  style={{ fontFamily: Typography.fontFamily.bodyBold, fontSize: 13 }}
                  className="text-light mb-1"
                >
                  Chef's Tip
                </Text>
                <Text
                  style={{ fontFamily: Typography.fontFamily.body, fontSize: 13 }}
                  className="text-muted leading-5"
                >
                  Let the meat rest for 5 minutes after cooking to lock in
                  the juices and maximize flavor.
                </Text>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const FEATURED_RECIPES = [
  { id: "1", title: "Pan Seared Salmon", difficulty: "Easy", cookTime: 25 },
  { id: "2", title: "Chicken Tikka Masala", difficulty: "Medium", cookTime: 45 },
  { id: "3", title: "Beef Wellington", difficulty: "Hard", cookTime: 90 },
];
