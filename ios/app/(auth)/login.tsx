import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as AppleAuthentication from "expo-apple-authentication";
import { router } from "expo-router";
import { Colors, Typography } from "../../theme";
import { supabase } from "../../lib/supabase";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  async function handleEmailAuth() {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const { error } = isSignUp
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) throw error;
      router.replace("/(tabs)");
    } catch (err: any) {
      Alert.alert("Auth Error", err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAppleSignIn() {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      if (credential.identityToken) {
        const { error } = await supabase.auth.signInWithIdToken({
          provider: "apple",
          token: credential.identityToken,
        });
        if (error) throw error;
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      if (err.code !== "ERR_REQUEST_CANCELED") {
        Alert.alert("Apple Sign-In Error", err.message);
      }
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, padding: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo / Header */}
        <View className="flex-1 justify-center">
          <View className="items-center mb-12">
            <View
              className="w-20 h-20 rounded-2xl items-center justify-center mb-6"
              style={{ backgroundColor: Colors.surface }}
            >
              <Text style={{ fontSize: 40 }}>👨‍🍳</Text>
            </View>
            <Text
              style={{
                fontFamily: Typography.fontFamily.heading,
                fontSize: Typography.fontSize.h1,
              }}
              className="text-light text-center"
            >
              Chef Agent
            </Text>
            <Text
              style={{ fontFamily: Typography.fontFamily.body, fontSize: 15 }}
              className="text-muted mt-2 text-center"
            >
              Your AI-powered professional kitchen
            </Text>
          </View>

          {/* Form */}
          <View className="gap-y-4 mb-6">
            <Input
              placeholder="Email address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail-outline"
            />
            <Input
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              leftIcon="lock-closed-outline"
            />
          </View>

          <Button
            label={isSignUp ? "Create Account" : "Sign In"}
            onPress={handleEmailAuth}
            variant="primary"
            loading={loading}
          />

          <Button
            label={isSignUp ? "Already have an account? Sign In" : "New here? Create Account"}
            onPress={() => setIsSignUp(!isSignUp)}
            variant="ghost"
          />

          {Platform.OS === "ios" && (
            <>
              <View className="flex-row items-center my-4">
                <View className="flex-1 h-px bg-dark" />
                <Text className="text-muted mx-3 text-sm">or</Text>
                <View className="flex-1 h-px bg-dark" />
              </View>

              <AppleAuthentication.AppleAuthenticationButton
                buttonType={
                  AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
                }
                buttonStyle={
                  AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
                }
                cornerRadius={12}
                style={{ height: 50 }}
                onPress={handleAppleSignIn}
              />
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
