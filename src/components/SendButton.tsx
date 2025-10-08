import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import SendLogo from "../assets/icons/SendLogo";

const SendButton = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <SendLogo />
    </TouchableOpacity>
  );
};

export default SendButton;

const styles = StyleSheet.create({
  container: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1077AF",
  },
});
