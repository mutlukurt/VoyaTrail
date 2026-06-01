import React, { createContext, useState, useContext, useEffect } from 'react';
import { Platform } from 'react-native';

interface FavoritesContextType {
  likedIds: string[];
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  // Load initial favorites from localStorage on web
  useEffect(() => {
    if (Platform.OS === 'web') {
      try {
        const saved = localStorage.getItem('voyatrail_favorites');
        if (saved) {
          setLikedIds(JSON.parse(saved));
        } else {
          // Default starting bookmark
          setLikedIds(['aurora-pines']);
        }
      } catch (e) {
        setLikedIds(['aurora-pines']);
      }
    } else {
      setLikedIds(['aurora-pines']);
    }
  }, []);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const nextList = prev.includes(id) 
        ? prev.filter((item) => item !== id) 
        : [...prev, id];
      
      if (Platform.OS === 'web') {
        try {
          localStorage.setItem('voyatrail_favorites', JSON.stringify(nextList));
        } catch (e) {
          console.error('Failed to write to localStorage:', e);
        }
      }
      return nextList;
    });
  };

  const isLiked = (id: string) => likedIds.includes(id);

  return (
    <FavoritesContext.Provider value={{ likedIds, toggleLike, isLiked }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
