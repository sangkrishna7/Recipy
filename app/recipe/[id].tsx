import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import FavouriteButton from "../../components/FavouriteButton";
import { useFavourites } from "../../context/FavouritesContext";
import { Recipe, recipes } from "../../data/recipes";

export default function RecipeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe: Recipe | undefined = recipes.find((r) => r.id === id);
  const { favourites, toggleFavourite } = useFavourites();

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text>Recipe not found!</Text>
      </View>
    );
  }

  const isFav = favourites.some((r) => r.id === recipe.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={recipe.image} style={styles.image} />
      <View style={styles.header}>
        <Text style={styles.title}>{recipe.name}</Text>
        <FavouriteButton
          isFavourite={isFav}
          onPress={() => toggleFavourite(recipe)}
        />
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((item, idx) => (
        <Text key={idx} style={styles.listItem}>
          • {item}
        </Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {recipe.steps.map((step, idx) => (
        <Text key={idx} style={styles.listItem}>
          {idx + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: { fontSize: 22, fontWeight: "bold", flex: 1, flexWrap: "wrap" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
  listItem: { fontSize: 16, marginVertical: 4 },
});
