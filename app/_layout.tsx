import { ThemeContextProvider } from "@/context/ThemeContext";
import { AuthContextProvider } from "@/context/AuthContext";
import { useAuth } from "@/hooks/useAuth";
import { Stack, useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useEffect } from "react";

const RootStack = () => {
  const { isAuthenticated, isOnBoarded, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/(auth)/signin");
      return;
    }

    if (!isOnBoarded) {
      router.replace("/(auth)/onBoarding");
      return;
    }

    router.replace("/(tabs)");
  }, [isAuthenticated, isOnBoarded, isLoading, router]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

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