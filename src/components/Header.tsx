import { StyleSheet, View } from "react-native";
import React from "react";
import BackButton from "./BackButton";
import UserAvatar from "./UserAvatar";

const Header = () => {
  return (
    <View style={styles.header}>
      <BackButton />
      <UserAvatar />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
