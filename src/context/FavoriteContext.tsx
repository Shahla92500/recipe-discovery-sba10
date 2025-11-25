import { createContext, useState } from "react";

interface FavoriteContextType {
  favorites: string[];                // storing recipe IDs
  addFavorite: (idMeal: string) => void;
}

export const FavoriteContext = createContext<FavoriteContextType>({
  favorites: [],
  // default no-op so useContext() always has something
  addFavorite: () => {},
});

export function FavoriteProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);

  // add a favorite (avoid duplicates)
  function addFavorite(idMeal: string) {
    setFavorites((prev) =>
      prev.includes(idMeal) ? prev : [...prev, idMeal]
    );
  }

  return (
    <FavoriteContext.Provider value={{ favorites, addFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
}

export default FavoriteProvider;