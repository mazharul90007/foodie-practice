import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

const AddButton = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.textContainer}>
        <FontAwesome5 name="plus" size={18} color="#FF7622" />
        <Text style={styles.text}>ADD NEW</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AddButton;

const styles = StyleSheet.create({
  container: {
    paddingVertical: s(20),
    borderWidth: s(2),
    borderColor: "#F0F5FA",
    borderRadius: s(16),
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: s(16),
    fontWeight: 700,
    color: "#FF7622",
  },
  textContainer: {
    flexDirection: "row",
    gap: s(8),
  },
});
