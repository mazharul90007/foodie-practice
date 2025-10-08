import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";

const TopTabs = () => {
  const [activeTab, setActiveTab] = useState("Live");

  const Tabs = ["Live", "Recorded"];
  const activeBg = "#75563B";

  return (
    <View style={styles.container}>
      {Tabs.map((tab) => {
        return (
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === tab && { backgroundColor: activeBg },
            ]}
            onPress={() => setActiveTab(tab)}
            key={tab}
          >
            <Text
              style={
                activeTab === tab ? styles.activeText : styles.inActiveText
              }
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F4",
    borderRadius: s(12),
    padding: s(6),
    height: vs(40),
    marginVertical: vs(16),
  },
  tabButton: {
    height: vs(32),
    flex: 1,
    borderRadius: s(8),
    justifyContent: "center",
    alignItems: "center",
  },
  activeText: {
    fontSize: 14,
    fontWeight: 600,
    color: "#FFFFFF",
  },
  inActiveText: {
    fontSize: 14,
    fontWeight: 400,
    color: "#2C2016",
  },
});
