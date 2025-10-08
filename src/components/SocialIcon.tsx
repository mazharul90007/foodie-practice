import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { s } from "react-native-size-matters";

interface SocialIconProps {
  icon: React.ReactNode;
}
const SocialIcon: FC<SocialIconProps> = ({ icon }) => {
  return <View style={styles.container}>{icon}</View>;
};

export default SocialIcon;

const styles = StyleSheet.create({
  container: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E4E6E8",
  },
});
