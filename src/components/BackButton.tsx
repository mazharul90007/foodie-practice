import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

const BackButton = () => {
  return (
    <TouchableOpacity style={styles.button}>
      <FontAwesome5 name="chevron-left" size={17} color="black" />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    height: s(32),
    width: s(32),
    borderRadius: s(16),
    backgroundColor: "#ECF0F4",
    justifyContent: "center",
    alignItems: "center",
  },
});
