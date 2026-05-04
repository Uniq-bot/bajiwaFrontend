import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import IonIcon from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import authBg from "@/assets/loginAssets/authBg.png";
import { useTheme } from "@/hooks/useTheme";
import { Link, useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

const SignUp = () => {
    const theme = useTheme();
    const router = useRouter();
    const {signUp}= useAuth(); 
  const [isImageLoading, setIsImageLoading] = React.useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData]=useState({
    email:"",
    password:"",
    confirmPassword:"",
  })


const handleChange = (field:string, value:string) => {
  setFormData((prev) => ({ ...prev, [field]: value }));
};

  const handleSignup = async () => {
    if(formData.password !== formData.confirmPassword){
        Alert.alert("Error","Passwords do not match")
        return;
    }
    if(!formData.email || !formData.password || !formData.confirmPassword){
        Alert.alert("Error","All fields are required")
        return;
    }
    
    if(formData.password.length < 6){
        Alert.alert("Error","Password must be at least 6 characters long")
        return;
    }

    setIsLoading(true);
    try {
      const data=await signUp(formData);
      Alert.alert("Success","Account created successfully");
      console.log(data)
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error","An error occurred while creating your account. Please try again.");
      console.log("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  }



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
          Sign Up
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
              value={formData.email}
                onChangeText={(val) => handleChange("email", val)}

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
                onChangeText={(val) => handleChange("password", val)}
                value={formData.password}
                placeholder="********"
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
                Confirm Password
              </Text>
              <TextInput
                value={formData.confirmPassword}
  onChangeText={(val) => handleChange("confirmPassword", val)}
                placeholder="********"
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
            <View
              style={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                marginBottom: 40,
              }}
            >
              <Text>
                Already have an account?{" "}
                <Link
                  href={"/(auth)/signin"}
                  style={{
                    color: theme.PrimaryButtonColor,
                    fontFamily: "Serif",
                    fontWeight: "bold",
                  }}
                >
                  Sign In
                </Link>
              </Text>
            </View>
          </View>
          <View
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <TouchableOpacity
            onPress={handleSignup}
            disabled={isLoading}
              style={{
                width: "70%",
                alignSelf: "center",
                backgroundColor: theme.PrimaryTextColor,
                padding: 15,
                borderRadius: 5,
                display: "flex",
                alignItems: "center",
                opacity: isLoading ? 0.6 : 1,
              }}
            >
              {isLoading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text
                  style={{
                    color: "white",
                    fontFamily: "Serif",
                    fontWeight: "bold",
                  }}
                >
                  Sign Up
                </Text>
              )}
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
                  Signup with Google
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignUp;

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
