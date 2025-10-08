import { StyleSheet, Text, View } from "react-native";
import React from "react";
import BackButton from "../BackButton";
import { s } from "react-native-size-matters";

const PaymentHeader = () => {
  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.headerTitle}>Payment</Text>
    </View>
  );
};

export default PaymentHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    marginStart: s(16),
    fontSize: s(18),
    color: "#181C2E",
  },
});
