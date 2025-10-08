import { StyleSheet, View } from "react-native";
import React from "react";
import PaymentHeader from "../components/UI/PaymentHeader";
import PaymentMethodList from "../components/UI/PaymentMethodList";
import BankCard from "../components/UI/BankCard";
import AddButton from "../components/UI/AddButton";

const PaymentScreen = () => {
  return (
    <View>
      <PaymentHeader />
      <PaymentMethodList />
      <BankCard />
      <AddButton />
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
