import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  isFavourite: boolean;
  onPress: () => void;
};

export default function FavouriteButton({ isFavourite, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.heart}>{isFavourite ? "❤️" : "🤍"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 5,
  },
  heart: {
    fontSize: 22,
  },
});
