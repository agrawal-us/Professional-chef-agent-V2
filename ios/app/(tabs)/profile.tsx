import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Typography } from "../../theme";
import { useAuth } from "../../hooks/useAuth";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";

const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced", "Professional"];
const DIETARY_FLAGS = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"];

interface SettingRowProps {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  value?: string;
  onPress?: () => void;
}

function SettingRow({ icon, label, value, onPress }: SettingRowProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="flex-row items-center py-4 border-b border-dark"
    >
      <View
        className="w-9 h-9 rounded-lg items-center justify-center mr-3"
        style={{ backgroundColor: `${Colors.primary}20` }}
      >
        <Ionicons name={icon} size={18} color={Colors.primary} />
      </View>
      <Text
        style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 15 }}
        className="text-light flex-1"
      >
        {label}
      </Text>
      {value && (
        <Text
          style={{ fontFamily: Typography.fontFamily.body, fontSize: 13 }}
          className="text-muted mr-2"
        >
          {value}
        </Text>
      )}
      <Ionicons name="chevron-forward" size={16} color={Colors.muted} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  const handleSignOut = () =>
    Alert.alert("Sign Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: signOut },
    ]);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Avatar + name */}
        <View className="items-center pt-8 pb-6 px-5">
          <View
            className="w-20 h-20 rounded-full items-center justify-center mb-3"
            style={{ backgroundColor: Colors.surface }}
          >
            <Ionicons name="person" size={36} color={Colors.primary} />
          </View>
          <Text
            style={{ fontFamily: Typography.fontFamily.heading, fontSize: 22 }}
            className="text-light"
          >
            {user?.email?.split("@")[0] ?? "Chef"}
          </Text>
          <Text
            style={{ fontFamily: Typography.fontFamily.body, fontSize: 13 }}
            className="text-muted mt-1"
          >
            {user?.email ?? ""}
          </Text>
          <View className="mt-3">
            <Badge variant="info" label="Intermediate" />
          </View>
        </View>

        {/* Dietary flags */}
        <View className="px-5 mb-4">
          <Text
            style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 12 }}
            className="text-muted mb-2"
          >
            DIETARY PREFERENCES
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {DIETARY_FLAGS.map((flag) => (
              <Badge key={flag} variant="info" label={flag} />
            ))}
          </View>
        </View>

        {/* Settings */}
        <View className="mx-5">
          <Card>
            <SettingRow icon="person-outline" label="Edit Profile" />
            <SettingRow
              icon="nutrition-outline"
              label="Skill Level"
              value="Intermediate"
            />
            <SettingRow icon="globe-outline" label="Cuisine Preferences" />
            <SettingRow icon="notifications-outline" label="Notifications" />
            <SettingRow icon="shield-outline" label="Privacy" />
          </Card>
        </View>

        {/* Sign out */}
        <TouchableOpacity
          onPress={handleSignOut}
          activeOpacity={0.8}
          className="mx-5 mt-4 mb-8 py-4 rounded-xl border items-center"
          style={{ borderColor: Colors.error }}
        >
          <Text
            style={{ fontFamily: Typography.fontFamily.bodyMedium, fontSize: 15, color: Colors.error }}
          >
            Sign Out
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
