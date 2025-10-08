import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import CardIcon from "../../assets/icons/CardIcon";

const BankCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <CardIcon />
      </View>
      <Text style={styles.title}>No master card added</Text>
      <Text style={styles.subTitle}>
        You can add a mastercard and save it for later
      </Text>
    </View>
  );
};

export default BankCard;

const styles = StyleSheet.create({
  container: {
    marginVertical: vs(24),
    backgroundColor: "#F0F5FA",
    paddingVertical: vs(24),
    paddingHorizontal: s(30),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(16),
  },
  card: {
    marginBottom: s(16),
  },
  title: {
    fontSize: s(18),
    fontWeight: 600,
    marginBottom: s(6),
  },
  subTitle: {
    fontSize: s(16),
    color: "#2D2D2D",
    textAlign: "center",
  },
});
