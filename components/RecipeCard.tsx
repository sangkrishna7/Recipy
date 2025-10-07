import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Recipe } from "../data/recipes";

type Props = {
  recipe: Recipe;
  isFavourite: boolean;
  onFavouriteToggle: () => void;
  onPress: () => void;
};

export default function RecipeCard({ recipe, isFavourite, onFavouriteToggle, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={recipe.image} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.name}>{recipe.name}</Text>
        <TouchableOpacity onPress={onFavouriteToggle}>
          <Text style={styles.heart}>{isFavourite ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    backgroundColor: "#ffe9d6",
    borderRadius: 10,
    overflow: "hidden",
    flex: 1,
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
  },
  name: { fontWeight: "bold", fontSize: 16, flex: 1, flexWrap: "wrap" },
  heart: { fontSize: 20, marginLeft: 5 },
});
