import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Image } from "expo-image";
import logo from "@/assets/Logo.png";
const onBoarding = () => {
  return (
    <View
      style={{
        display: "flex",
        alignItems: "center",
        paddingTop: 50,
        height: "100%",
      }}
    >
      <View
        style={{
          width: "100%",
          height: 200,
          //   backgroundColor: "red",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image source={logo} style={{ width: 200, height: "100%" }} />
      </View>
      <View style={{ width: "100%", height: "100%", backgroundColor: "red" }}>
        <View>
          <View>

          </View>
          <View>
            
          </View>
        </View>

        <TouchableOpacity>
          <Text>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default onBoarding;
