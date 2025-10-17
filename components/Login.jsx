import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Colors } from "./../constants/Colors";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  return (
    <View>
      <Image
        source={require("./../assets/images/friendship.jpg")}
        style={{
          width: "100%",
          height: 600,
        }}
      />
      <View
        style={{
          backgroundColor: Colors.WHITE,
          marginTop: -20,
          height: "100%",
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontFamily: "outfitBold",
            textAlign: "center",
            marginTop: 1,
          }}
        >
          {" "}
          AI Travel Planner
        </Text>
        <Text
          style={{
            fontFamily: "outfitRegular",
            fontSize: 17,
            textAlign: "justify",
            color: Colors.GRAY,
            marginTop: 20,
            padding: "1",
          }}
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam,
          nobis? Rem aspernatur corporis modi fuga amet beatae aut minus,
          tempora ea perspiciatis architecto porro nulla quidem consequuntur
          natus quod facilis.
        </Text>
        <View
          //button
          style={{
            padding: 10,
            backgroundColor: Colors.PRIMARY,
            borderRadius: 99,
            marginTop: "5%",
          }}
        >
          <TouchableOpacity
            style={{
              color: Colors.WHITE,
              textAlign: "center",
              fontFamily: "outfitRegular",
              fontSize: 25,
            }}
            onPress={() => router.push("/auth/sign-in")}
          >
            Get Started
          </TouchableOpacity>
        </View>

        <View
          //button
          style={{
            padding: 10,
            backgroundColor: "#496D3A",
            borderRadius: 99,
            marginTop: "5%",
          }}
        >
          <TouchableOpacity
            style={{
              color: Colors.WHITE,
              textAlign: "center",
              fontFamily: "outfitRegular",
              fontSize: 25,
            }}
            onPress={() => router.push("calculator/calc")}
          >
            Open Calculator
          </TouchableOpacity>
        </View>

        <View
          //button
          style={{
            padding: 10,
            backgroundColor: "#496D3A",
            borderRadius: 99,
            marginTop: "5%",
          }}
        >
          <TouchableOpacity
            style={{
              color: Colors.WHITE,
              textAlign: "center",
              fontFamily: "outfitRegular",
              fontSize: 25,
            }}
            onPress={() => router.push("call/caller")}
          >
            Make Phone Call
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}
