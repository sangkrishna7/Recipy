import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavourites } from "../context/FavouritesContext";
import { Recipe } from "../data/recipes";

export default function FavouritesScreen() {
  const { favourites, toggleFavourite } = useFavourites();
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const windowWidth = Dimensions.get("window").width;
  const cardMargin = 10;
  const minCardWidth = 150;
  const numColumns =
    Math.floor(windowWidth / (minCardWidth + cardMargin * 2)) || 1;
  const cardWidth =
    (windowWidth - cardMargin * 2 * numColumns) / numColumns;

  // ✅ Efficient filtering using useMemo
  const filteredFavourites = useMemo(() => {
    const lowerQuery = searchQuery.toLowerCase();
    return favourites.filter((r: Recipe) =>
      r.name.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery, favourites]);

  const renderItem = ({ item }: { item: Recipe }) => {
    const isFav = favourites.some((r) => r.id === item.id);

    return (
      <TouchableOpacity
        style={[styles.card, { width: cardWidth }]}
        onPress={() => router.push(`/recipe/${item.id}`)} // Navigate to recipe
      >
        <Image source={item.image} style={styles.image} />
        <View style={styles.cardContent}>
          <Text style={styles.name}>{item.name}</Text>
          <TouchableOpacity onPress={() => toggleFavourite(item)}>
            <Text style={styles.heart}>{isFav ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* ✅ App Name + Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.appName}>🍳 Recipy</Text>
        <TextInput
          placeholder="Search favourites..."
          value={searchQuery}
          onChangeText={setSearchQuery} // live search
          style={styles.searchBar}
        />
      </View>

      {/* ✅ Favourites List */}
      <FlatList
        data={filteredFavourites}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        key={numColumns} // re-render on orientation change
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 15,
    paddingBottom: 5,
    backgroundColor: "#fff",
    zIndex: 10,
    elevation: 5,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff6347",
    textAlign: "center",
    marginBottom: 10,
  },
  searchBar: {
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fafafa",
  },
  list: {
    paddingBottom: 20,
    paddingHorizontal: 5,
  },
  card: {
    margin: 10,
    backgroundColor: "#ffe9d6",
    borderRadius: 10,
    overflow: "hidden",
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
  name: {
    fontWeight: "bold",
    fontSize: 16,
    flex: 1,
    flexWrap: "wrap",
  },
  heart: {
    fontSize: 20,
    marginLeft: 5,
  },
});
