import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Header from "../components/Header";
import MediaPlatforms from "../components/UI/MediaPlatforms";
import { s, vs } from "react-native-size-matters";

const ContactUsScreen = () => {
  return (
    <View>
      <View style={styles.header}>
        <Header />
      </View>
      <Text style={styles.heading}>Contact Us</Text>
      <MediaPlatforms />
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  header: {
    marginBottom: 26,
  },
  heading: {
    fontSize: 36,
    color: "black",
  },
});
