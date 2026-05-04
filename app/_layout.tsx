import { ThemeContextProvider } from "@/context/ThemeContext";
import { AuthContextProvider } from "@/context/AuthContext";
import { useAuth } from "@/hooks/useAuth";
import { Stack, router } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useEffect } from "react";

const RootStack = () => {
  const { isAuthenticated, isOnBoarded, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return; // wait for check to finish

    if (!isAuthenticated) {
      router.replace("/(auth)/signup");
    } else if (!isOnBoarded) {
      router.replace("/(auth)/onBoarding");
    } else {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, isOnBoarded, isLoading]); // runs when these change

  if (isLoading) return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );

  // Always render the Stack — routing is handled by useEffect above
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <ThemeContextProvider>
      <AuthContextProvider>
        <RootStack />
      </AuthContextProvider>
    </ThemeContextProvider>
  );
}