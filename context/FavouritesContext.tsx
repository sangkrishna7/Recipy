// context/FavouritesContext.tsx
import React, { createContext, ReactNode, useContext, useState } from "react";
import { Recipe } from "../data/recipes";

type FavouritesContextType = {
  favourites: Recipe[];
  toggleFavourite: (recipe: Recipe) => void;
};

const FavouritesContext = createContext<FavouritesContextType | undefined>(undefined);

export const FavouritesProvider = ({ children }: { children: ReactNode }) => {
  const [favourites, setFavourites] = useState<Recipe[]>([]);

  const toggleFavourite = (recipe: Recipe) => {
    setFavourites((prev) => {
      const exists = prev.find((r) => r.id === recipe.id);
      if (exists) {
        return prev.filter((r) => r.id !== recipe.id);
      } else {
        return [...prev, recipe];
      }
    });
  };

  return (
    <FavouritesContext.Provider value={{ favourites, toggleFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
};

export const useFavourites = () => {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
};
