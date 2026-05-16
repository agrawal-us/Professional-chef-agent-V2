import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography } from "../../theme";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { StarRating } from "../../components/ui/StarRating";

interface HistoryItem {
  id: string;
  recipeTitle: string;
  cuisine: string;
  cookedAt: string;
  rating: number;
  status: "completed" | "abandoned";
}

const MOCK_HISTORY: HistoryItem[] = [
  {
    id: "1",
    recipeTitle: "Pan Seared Salmon",
    cuisine: "American",
    cookedAt: "Today, 7:30 PM",
    rating: 4.5,
    status: "completed",
  },
  {
    id: "2",
    recipeTitle: "Chicken Tikka Masala",
    cuisine: "Indian",
    cookedAt: "Yesterday, 6:00 PM",
    rating: 5,
    status: "completed",
  },
  {
    id: "3",
    recipeTitle: "Beef Wellington",
    cuisine: "British",
    cookedAt: "3 days ago",
    rating: 0,
    status: "abandoned",
  },
];

function HistoryCard({ item }: { item: HistoryItem }) {
  return (
    <Card style={{ marginHorizontal: 20, marginBottom: 12 }}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-3">
          <Text
            style={{ fontFamily: Typography.fontFamily.heading, fontSize: 16 }}
            className="text-light mb-1"
          >
            {item.recipeTitle}
          </Text>
          <Text
            style={{ fontFamily: Typography.fontFamily.body, fontSize: 13 }}
            className="text-muted mb-2"
          >
            {item.cuisine} · {item.cookedAt}
          </Text>
          {item.status === "completed" && item.rating > 0 && (
            <StarRating value={item.rating} readonly size={16} />
          )}
        </View>
        <Badge
          variant={item.status === "completed" ? "success" : "error"}
          label={item.status === "completed" ? "Done" : "Stopped"}
        />
      </View>
    </Card>
  );
}

export default function HistoryScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-5 pt-4 pb-4">
        <Text
          style={{
            fontFamily: Typography.fontFamily.heading,
            fontSize: Typography.fontSize.h2,
          }}
          className="text-light"
        >
          History
        </Text>
        <Text
          style={{ fontFamily: Typography.fontFamily.body, fontSize: 14 }}
          className="text-muted mt-1"
        >
          Your past cooking sessions
        </Text>
      </View>

      {MOCK_HISTORY.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Ionicons name="time-outline" size={56} color={Colors.muted} />
          <Text
            style={{ fontFamily: Typography.fontFamily.heading, fontSize: 20 }}
            className="text-light mt-4 mb-2"
          >
            No history yet
          </Text>
          <Text
            style={{ fontFamily: Typography.fontFamily.body, fontSize: 14 }}
            className="text-muted text-center"
          >
            Complete your first recipe to see it here
          </Text>
        </View>
      ) : (
        <FlatList
          data={MOCK_HISTORY}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <HistoryCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </SafeAreaView>
  );
}
