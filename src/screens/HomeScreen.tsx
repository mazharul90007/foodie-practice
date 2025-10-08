import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { vs } from "react-native-size-matters";
import TopTabs from "../components/UI/TopTabs";
import MeditationCard from "../components/MeditationCard";
import { dummyData } from "../assets/data/data";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meditations </Text>
      <Text style={styles.subtitle}>Join your Favorite Meditation class</Text>
      <TopTabs />

      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MeditationCard
            imageURL={item.image}
            title={item.title}
            date={item.date}
          />
        )}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{
          marginBottom: vs(16),
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          paddingBottom: vs(150),
        }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: vs(24),
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1D150F",
    paddingVertical: vs(6),
  },
  subtitle: {
    fontSize: 14,
  },
});
