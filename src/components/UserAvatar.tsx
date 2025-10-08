import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";

const UserAvatar = () => {
  return (
    <View>
      <Image
        style={styles.image}
        source={{ uri: "https://tinyurl.com/b75h5ftw" }}
      />
    </View>
  );
};

export default UserAvatar;

const styles = StyleSheet.create({
  image: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
  },
});
