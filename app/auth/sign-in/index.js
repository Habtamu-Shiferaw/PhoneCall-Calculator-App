import { useNavigation } from "expo-router";
import React, { useEffect } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Colors } from "./../../../constants/Colors";
import { TouchableOpacity } from "react-native";

export default function SignIn() {
  const navigation = useNavigation();

  // Move navigation options to useEffect
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  return (
    <View
      style={{
        padding: 25,
        paddingTop: 50,
        backgroundColor: Colors.WHITE,
        height: "100%",
      }}
    >
      <Text
        style={{
          fontFamily: "OutfitBold",
          fontSize: 30,
        }}
      >
        Let's Sign You In
      </Text>
      <Text
        style={{
          fontFamily: "OutfitRegular",
          fontSize: 30,
          color: Colors.GRAY,
          marginTop: 20,
        }}
      >
        Welcome Back
      </Text>
      <Text
        style={{
          fontFamily: "OutfitRegular",
          fontSize: 30,
          color: Colors.GRAY,
          marginTop: 10,
        }}
      >
        You've been missed
      </Text>
      <View
        style={{
          marginTop: 50,
        }}
      >
        <Text
          style={{
            fontFamily: "OutfitRegular",
          }}
        >
          Email
        </Text>
        <TextInput placeholder="Enter Email" style={styles.input} />
      </View>

      <View
        style={{
          marginTop: 20,
        }}
      >
        <Text
          style={{
            fontFamily: "OutfitRegular",
          }}
        >
          Password
        </Text>
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          placeholder="Enter Password"
        />
      </View>

      {/* Sign In Button */}
      <View
        style={{
          padding: 10,
          backgroundColor: "#228822",
          borderRadius: 15,
          marginTop: 50,
        }}
      >
        <TouchableOpacity>
          <Text
            style={{
              color: Colors.WHITE,
              textAlign: "center",
              fontSize: 25,
              fontFamily: "OutfitRegular",
            }}
          >
            Sign In
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          padding: 10,
          backgroundColor: "#112277",
          borderRadius: 15,
          marginTop: 10,
        }}
      >
        <TouchableOpacity>
          <Text
            style={{
              color: Colors.WHITE,
              textAlign: "center",
              fontSize: 25,
              fontFamily: "OutfitRegular",
            }}
          >
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 15,
    borderWidth: 1, // Fix typo: changed "border" to "borderWidth"
    borderRadius: 15,
    borderColor: Colors.GRAY,
  },
});
