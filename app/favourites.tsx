// app/favourites.tsx
import React, { useState } from "react";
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

  const windowWidth = Dimensions.get("window").width;
  const cardMargin = 10;
  const minCardWidth = 150;
  const numColumns = Math.floor(windowWidth / (minCardWidth + cardMargin * 2)) || 1;
  const cardWidth = (windowWidth - cardMargin * 2 * numColumns) / numColumns;

  const filteredFavourites = favourites.filter((r: Recipe) =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: Recipe }) => {
    const isFav = favourites.some((r) => r.id === item.id);

    return (
      <View style={[styles.card, { width: cardWidth }]}>
        <Image source={item.image} style={styles.image} />
        <View style={styles.cardContent}>
          <Text style={styles.name}>{item.name}</Text>
          <TouchableOpacity onPress={() => toggleFavourite(item)}>
            <Text style={styles.heart}>{isFav ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Sticky header (app name + search)
  const renderHeader = () => (
    <View style={styles.stickyHeader}>
      <Text style={styles.appName}>🍳 Recipy</Text>
      <TextInput
        placeholder="Search favourites..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
      />
    </View>
  );

  return (
    <FlatList
      data={filteredFavourites}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      key={numColumns}
      contentContainerStyle={styles.list}
      stickyHeaderIndices={[0]}
      ListHeaderComponent={renderHeader}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingBottom: 20, backgroundColor: "#fff" },
  stickyHeader: {
    backgroundColor: "#fff",
    paddingBottom: 10,
    zIndex: 10,
    elevation: 5,
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 10,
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
  },
  card: {
    margin: 10,
    backgroundColor: "#ffe9d6",
    borderRadius: 10,
    overflow: "hidden",
  },
  image: { width: "100%", height: 150, resizeMode: "cover" },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
  },
  name: { fontWeight: "bold", fontSize: 16, flex: 1, flexWrap: "wrap" },
  heart: { fontSize: 20, marginLeft: 5 },
});
