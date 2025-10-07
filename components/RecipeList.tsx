import React from "react";
import { Dimensions, FlatList, StyleSheet } from "react-native";
import { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

type Props = {
  recipes: Recipe[];
  favourites: Recipe[];
  onToggleFavourite: (recipe: Recipe) => void;
  onPressRecipe: (recipe: Recipe) => void;
};

export default function RecipeList({ recipes, favourites, onToggleFavourite, onPressRecipe }: Props) {
  const windowWidth = Dimensions.get("window").width;
  const cardMargin = 10;
  const minCardWidth = 150;
  const numColumns = Math.floor(windowWidth / (minCardWidth + cardMargin * 2)) || 1;

  return (
    <FlatList
      data={recipes}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      key={numColumns} // re-render when numColumns changes
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const isFav = favourites.some((r) => r.id === item.id);
        return (
          <RecipeCard
            recipe={item}
            isFavourite={isFav}
            onFavouriteToggle={() => onToggleFavourite(item)}
            onPress={() => onPressRecipe(item)}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: 10,
  },
});
