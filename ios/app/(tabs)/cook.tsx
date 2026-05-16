import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography } from "../../theme";
import { useSessionStore } from "../../store/sessionStore";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { ChipTag } from "../../components/ui/ChipTag";

export default function CookScreen() {
  const { ingredients, selectedRecipe, cookStep, removeIngredient, nextStep, reset } =
    useSessionStore();

  if (selectedRecipe) {
    const step = selectedRecipe.steps[cookStep];
    const total = selectedRecipe.steps.length;

    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 px-5 pt-4">
          <View className="flex-row items-center justify-between mb-6">
            <TouchableOpacity onPress={reset}>
              <Ionicons name="arrow-back" size={24} color={Colors.light} />
            </TouchableOpacity>
            <Text
              style={{ fontFamily: Typography.fontFamily.heading, fontSize: 16 }}
              className="text-light"
            >
              {selectedRecipe.title}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <ProgressBar
            current={cookStep + 1}
            total={total}
            label={`Step ${cookStep + 1} of ${total}`}
          />

          <Card style={{ marginTop: 24, flex: 1 }}>
            <View className="flex-row items-center gap-x-3 mb-4">
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: Colors.primary }}
              >
                <Text
                  style={{ fontFamily: Typography.fontFamily.bodyBold, fontSize: 16 }}
                  className="text-light"
                >
                  {cookStep + 1}
                </Text>
              </View>
              <Text
                style={{ fontFamily: Typography.fontFamily.heading, fontSize: 18 }}
                className="text-light flex-1"
              >
                {step?.instruction ?? ""}
              </Text>
            </View>

            {step?.tip && (
              <View
                className="rounded-lg p-3 mb-4"
                style={{ backgroundColor: `${Colors.accent}15` }}
              >
                <Text
                  style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 13, color: Colors.accent }}
                >
                  Tip: {step.tip}
                </Text>
              </View>
            )}
          </Card>

          <View className="py-5">
            <Button
              label={cookStep < total - 1 ? "Next Step" : "Complete"}
              onPress={cookStep < total - 1 ? nextStep : reset}
              variant="primary"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4 pb-6">
          <Text
            style={{ fontFamily: Typography.fontFamily.heading, fontSize: Typography.fontSize.h2 }}
            className="text-light mb-2"
          >
            Let's Cook
          </Text>
          <Text
            style={{ fontFamily: Typography.fontFamily.body, fontSize: 14 }}
            className="text-muted"
          >
            Add your ingredients and let Claude pick the perfect recipe.
          </Text>
        </View>

        {/* Ingredient chips */}
        <View className="px-5 mb-6">
          <Text
            style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 13 }}
            className="text-muted mb-3"
          >
            INGREDIENTS ({ingredients.length})
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {ingredients.map((ing) => (
              <ChipTag
                key={ing.name}
                label={ing.name}
                onRemove={() => removeIngredient(ing.name)}
              />
            ))}
            <ChipTag label="+ Add" onPress={() => {}} />
          </View>
        </View>

        {ingredients.length > 0 && (
          <View className="mx-5">
            <Button
              label="Find Recipes"
              variant="primary"
              onPress={() => {}}
              icon="search"
            />
          </View>
        )}

        {ingredients.length === 0 && (
          <View className="items-center py-16 px-8">
            <Ionicons name="restaurant-outline" size={56} color={Colors.muted} />
            <Text
              style={{ fontFamily: Typography.fontFamily.heading, fontSize: 20 }}
              className="text-light mt-4 mb-2 text-center"
            >
              No ingredients yet
            </Text>
            <Text
              style={{ fontFamily: Typography.fontFamily.body, fontSize: 14 }}
              className="text-muted text-center"
            >
              Scan your fridge or type ingredients to get started
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
