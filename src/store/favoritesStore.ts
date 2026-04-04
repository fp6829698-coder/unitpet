import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// AsyncStorage mock for web
const AsyncStorage = {
  getItem: async (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  setItem: async (key: string, value: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  },
  removeItem: async (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }
};

interface Pet {
  id: string;
  name: string;
  age: string;
  breed: string;
  image: string;
  location: string;
  type: 'perro' | 'gato';
  size: 'pequeño' | 'mediano' | 'grande';
  gender: 'macho' | 'hembra';
}

interface FavoritesStore {
  favorites: Pet[];
  addFavorite: (pet: Pet) => void;
  removeFavorite: (petId: string) => void;
  isFavorite: (petId: string) => boolean;
  toggleFavorite: (pet: Pet) => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (pet: Pet) => {
        set((state) => {
          const exists = state.favorites.some((fav: Pet) => fav.id === pet.id);
          if (!exists) {
            return { favorites: [...state.favorites, pet] };
          }
          return state;
        });
      },
      
      removeFavorite: (petId: string) => {
        set((state) => ({
          favorites: state.favorites.filter((pet: Pet) => pet.id !== petId)
        }));
      },
      
      isFavorite: (petId: string) => {
        const state = get();
        return state.favorites.some((pet: Pet) => pet.id === petId);
      },
      
      toggleFavorite: (pet: Pet) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(pet.id)) {
          removeFavorite(pet.id);
        } else {
          addFavorite(pet);
        }
      }
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
