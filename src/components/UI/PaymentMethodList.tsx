import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import CashIcon from "../../assets/icons/CashIcon";
import VisaIcon from "../../assets/icons/VisaIcon";
import MasterCard from "../../assets/icons/masterCard";
import Paypal from "../../assets/icons/Paypal";
import PaymentMethodCard from "../PaymentMethodCard";
import { s } from "react-native-size-matters";

const paymentMethods = [
  { title: "Cash", icon: <CashIcon /> },
  { title: "Visa", icon: <VisaIcon /> },
  { title: "Mastercard", icon: <MasterCard /> },
  { title: "Paypal", icon: <Paypal /> },
];

const PaymentMethodList = () => {
  const [selectedMethod, setSelectedMethod] = useState("");

  return (
    <View style={styles.container}>
      <FlatList
        data={paymentMethods}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <PaymentMethodCard
            title={item.title}
            icon={item.icon}
            isSelected={selectedMethod === item.title}
            onPress={() => setSelectedMethod(item.title)}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: s(8),
          paddingTop: s(16),
        }}
      />
    </View>
  );
};

export default PaymentMethodList;

const styles = StyleSheet.create({
  container: {
    marginTop: s(16),
  },
});
