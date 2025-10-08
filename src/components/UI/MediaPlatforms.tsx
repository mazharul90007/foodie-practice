import { StyleSheet, Text, View } from "react-native";
import React from "react";
import SocialMedia from "../SocialMedia";
import { s, vs } from "react-native-size-matters";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

const MediaPlatforms = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Social Media Platforms</Text>
      <View>
        <SocialMedia
          text="WhatsApp"
          icon={<FontAwesome5 name="whatsapp" size={24} color="#00A2F3" />}
        />
        <SocialMedia
          text="Twitter"
          icon={<FontAwesome5 name="twitter" size={24} color="#00A2F3" />}
        />
        <SocialMedia
          text="Instagram"
          icon={<FontAwesome5 name="instagram" size={24} color="#00A2F3" />}
        />
        <SocialMedia
          text="Snap Chat"
          icon={
            <FontAwesome5 name="snapchat-ghost" size={24} color="#00A2F3" />
          }
        />
        <SocialMedia
          text="Tik Tok"
          icon={<FontAwesome5 name="tiktok" size={24} color="#00A2F3" />}
        />
      </View>
    </View>
  );
};

export default MediaPlatforms;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: s(20),
    backgroundColor: "#F5F5FA",
    borderRadius: 16,
    marginVertical: 28,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
});
