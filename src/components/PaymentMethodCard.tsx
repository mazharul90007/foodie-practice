import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, ReactNode } from "react";
import CashIcon from "../assets/icons/CashIcon";
import { s, vs } from "react-native-size-matters";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

interface PaymentMethodCardProps {
  isSelected: Boolean;
  title: string;
  icon: ReactNode;
  onPress?: () => void;
}

const PaymentMethodCard: FC<PaymentMethodCardProps> = ({
  isSelected = false,
  title,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={[styles.iconContainer, isSelected && styles.selectedCard]}>
        {isSelected && (
          <View style={styles.tickContainer}>
            <FontAwesome5 name="check" size={16} color="#fff" />
          </View>
        )}
        {icon}
      </View>
      <Text style={styles.paymentMethod}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PaymentMethodCard;

const styles = StyleSheet.create({
  container: {
    width: s(85),
  },
  iconContainer: {
    width: s(85),
    height: vs(72),
    borderRadius: s(16),
    backgroundColor: "#F0F5FA",
    alignItems: "center",
    justifyContent: "center",
  },
  paymentMethod: {
    textAlign: "center",
    marginTop: s(4),
    fontSize: s(16),
  },
  selectedCard: {
    backgroundColor: "#fff",
    borderWidth: s(2),
    borderColor: "#FF7622",
  },
  tickContainer: {
    height: s(24),
    width: s(24),
    borderRadius: s(12),
    backgroundColor: "#FF7622",
    borderWidth: s(2),
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: s(-8),
    right: s(-8),
  },
});
