import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { LinearGradient } from "expo-linear-gradient";
import VideoIcon from "../assets/icons/VideoIcon";

const phoneWidth = Dimensions.get("window").width;
const cardWidth = (phoneWidth - s(16) * 3) / 2;

interface MeditationCardProps {
  imageURL: string;
  title: string;
  date: string;
}

const MeditationCard: FC<MeditationCardProps> = ({ imageURL, title, date }) => {
  return (
    <ImageBackground
      source={{ uri: imageURL }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.7)"]}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.liveBadge}>
        <Text style={styles.badgeText}>Live</Text>
      </View>
      <View style={styles.cardContainer}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.dateContainer}>
          <VideoIcon />
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default MeditationCard;

const styles = StyleSheet.create({
  imageContainer: {
    height: vs(140),
    width: cardWidth,
    overflow: "hidden",
    borderRadius: s(12),
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "cover",
  },
  cardContainer: {
    position: "absolute",
    padding: s(10),
    bottom: 0,
    left: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: 600,
    color: "#FFFFFF",
  },
  date: {
    fontSize: 12,
    color: "#FFFFFF",
    marginStart: s(7),
  },
  dateContainer: {
    flexDirection: "row",
  },
  liveBadge: {
    height: vs(22),
    width: s(40),
    backgroundColor: "#E41111",
    position: "absolute",
    top: 10,
    right: 10,
    borderRadius: s(16),
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 600,
    color: "#FFFFFF",
  },
});
