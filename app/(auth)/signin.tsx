import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useState } from "react";
import IonIcon from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { useTheme } from "@/hooks/useTheme";

const authBg = require("@/assets/loginAssets/authBg.png");
import { Link, useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

const SignIn = () => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const theme = useTheme();
  const router = useRouter();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSignIn = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    setIsLoading(true);
    try {
      await login(formData);
      Alert.alert("Success", "Logged in successfully");
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error", "Failed to login. Please check your credentials.");
      console.log("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View>
      <View style={styles.imageContainer}>
        <Image
          source={authBg}
          style={{ width: "100%", height: "100%" }}
          placeholder={{ blurhash: "LGF5]+Yk^6#M@-5c,1J5@[or[Q6." }} // optional blur placeholder
          contentFit="cover"
          transition={300}
        />
      </View>
      <View
        style={[
          styles.formContainer,
          { backgroundColor: theme.BackgroundColor },
        ]}
      >
        <Text
          style={{
            fontFamily: "Serif",
            fontSize: 30,
            fontWeight: "bold",
            color: theme.PrimaryTextColor,
          }}
        >
          Login
        </Text>
        <View style={{ width: "100%", marginTop: 20 }}>
          <View>
            <View>
              <Text
                style={{
                  marginBottom: 5,
                  fontFamily: "Serif",
                  color: theme.PrimaryTextColor,
                }}
              >
                Email
              </Text>
              <TextInput
                placeholder="Enter your email"
                placeholderTextColor={theme.SecondaryTextColor}
                style={{
                  fontFamily: "Serif",
                  borderWidth: 1,
                  borderColor: theme.PrimaryTextColor,
                  borderRadius: 5,
                  padding: 15,
                  marginBottom: 20,
                  color: theme.PrimaryTextColor,
                }}
              />
            </View>
            <View>
              <Text
                style={{
                  marginBottom: 5,
                  fontFamily: "Serif",
                  color: theme.PrimaryTextColor,
                }}
              >
                Password
              </Text>
              <TextInput
                placeholder="********"
                placeholderTextColor={theme.SecondaryTextColor}
                style={{
                  fontFamily: "Serif",
                  borderWidth: 1,
                  borderColor: theme.PrimaryTextColor,
                  borderRadius: 5,
                  padding: 15,
                  marginBottom: 10,
                  color: theme.PrimaryTextColor,
                }}
              />
            </View>
            <View
              style={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                marginBottom: 40,
              }}
            >
              <Text>
                New user?{" "}
                <Link href={"/(auth)/signup"}
                  style={{
                    color: theme.PrimaryButtonColor,
                    fontFamily: "Serif",
                    fontWeight: "bold",
                  }}
                >
                  Sign Up
                </Link>
              </Text>
            </View>
          </View>
          <View style={{ width: "100%", display: "flex", alignItems: "center", gap: 10 }}>
            <TouchableOpacity
              style={{
                width: "70%",
                alignSelf: "center",
                backgroundColor: theme.PrimaryTextColor,
                padding: 15,
                borderRadius: 5,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontFamily: "Serif",
                  fontWeight: "bold",
                }}
              >
                Next
              </Text>
            </TouchableOpacity>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-around",
                width: "100%",
                marginVertical: 20,
              }}
            >
              <View
                style={{ width: 150, height: 1, backgroundColor: "gray" }}
              />
              <Text
                style={{ color: theme.SecondaryTextColor, fontFamily: "Serif" }}
              >
                or
              </Text>
              <View
                style={{ width: 150, height: 1, backgroundColor: "gray" }}
              />
            </View>
            <TouchableOpacity
              style={{
                width: "70%",
                alignSelf: "center",
                backgroundColor: theme.PrimaryTextColor,
                padding: 15,
                borderRadius: 5,
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 10,
                  alignItems: "center",
                }}
              >
                <IonIcon name="logo-google" size={24} color="white" />

                <Text
                  style={{
                    color: "white",
                    fontFamily: "Serif",
                    fontWeight: "bold",
                  }}
                >
                  Login with Google
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  imageContainer: {
    width: "100%",
    height: 250,
  },
  formContainer: {
    width: "100%",
    height: "100%",
    borderRadius: 30,
    marginTop: -50,
    display: "flex",
    alignItems: "center",
    padding: 20,
  },
});
