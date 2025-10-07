import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { FavouritesProvider } from "../context/FavouritesContext";

export default function Layout() {
  return (
    <FavouritesProvider>
      <View style={styles.container}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: styles.tabBar,
            tabBarActiveTintColor: "#ff6347",
            tabBarInactiveTintColor: "#888",
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Home",
              tabBarLabel: ({ focused }) => (
                <Text style={{ color: focused ? "#ff6347" : "#888" }}>
                  🏠 Home
                </Text>
              ),
              tabBarIcon: () => null,
            }}
          />
          <Tabs.Screen
            name="favourites"
            options={{
              title: "Favourites",
              tabBarLabel: ({ focused }) => (
                <Text style={{ color: focused ? "#ff6347" : "#888" }}>
                  ❤️ Favourites
                </Text>
              ),
              tabBarIcon: () => null,
            }}
          />
          <Tabs.Screen
            name="recipe/[id]" // Keep your dynamic page
            options={{
              title: "Recipes", // This is what will show in tab
              tabBarLabel: ({ focused }) => (
                <Text style={{ color: focused ? "#ff6347" : "#888" }}>
                  📖 Recipes
                </Text>
              ),
              tabBarIcon: () => null,
            }}
          />
        </Tabs>
      </View>
    </FavouritesProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: {
    height: 70,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#eee",
    elevation: 8,
    paddingBottom: 30,
  },
  tabLabel: {
    fontSize: 14,
    paddingBottom: 20,
  },
});
