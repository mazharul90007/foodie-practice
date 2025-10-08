import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import SocialIcon from "./SocialIcon";
import { s, vs } from "react-native-size-matters";
import SendButton from "./SendButton";

interface SocialMedia {
  text: string;
  icon: React.ReactNode;
}

const SocialMedia: FC<SocialMedia> = ({ text, icon }) => {
  return (
    <View style={styles.container}>
      <View style={styles.socialMediaTag}>
        <SocialIcon icon={icon} />
        <Text style={styles.mediaName}>{text}</Text>
      </View>
      <SendButton />
    </View>
  );
};

export default SocialMedia;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: vs(16),
    borderBottomWidth: 1,
    borderColor: "#E4E6E8",
    marginVertical: vs(6),
  },
  socialMediaTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  mediaName: {
    fontSize: 12,
    color: "#8083A3",
    marginLeft: s(14),
  },
});
