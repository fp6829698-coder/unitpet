import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useFavoritesStore } from '../../store/favoritesStore';
import PetCardWithFavorites from '../PetCardWithFavorites';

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

const mockPets: Pet[] = [
  {
    id: '1',
    name: 'Luna',
    age: '2 años',
    breed: 'Golden Retriever',
    image: 'https://via.placeholder.com/300x200/FFB6C1/000000?Text=Luna',
    location: 'Madrid',
    type: 'perro',
    size: 'grande',
    gender: 'hembra',
  },
  {
    id: '2',
    name: 'Max',
    age: '3 años',
    breed: 'Labrador',
    image: 'https://via.placeholder.com/300x200/87CEEB/000000?Text=Max',
    location: 'Barcelona',
    type: 'perro',
    size: 'grande',
    gender: 'macho',
  },
  {
    id: '3',
    name: 'Bella',
    age: '1 año',
    breed: 'Siamese',
    image: 'https://via.placeholder.com/300x200/DDA0DD/000000?Text=Bella',
    location: 'Valencia',
    type: 'gato',
    size: 'pequeño',
    gender: 'hembra',
  },
  {
    id: '4',
    name: 'Charlie',
    age: '4 años',
    breed: 'Bulldog',
    image: 'https://via.placeholder.com/300x200/F0E68C/000000?Text=Charlie',
    location: 'Sevilla',
    type: 'perro',
    size: 'mediano',
    gender: 'macho',
  },
];

const FavoritesScreen = () => {
  const { favorites } = useFavoritesStore();

  const handlePetPress = (pet: Pet) => {
    console.log('Favorite pet pressed:', pet.name);
    // TODO: Navigate to pet detail screen
  };

  const renderPet = ({ item }: { item: Pet }) => (
    <PetCardWithFavorites pet={item} onPress={handlePetPress} />
  );

  if (favorites.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🤍</Text>
          <Text style={styles.emptyTitle}>No tienes favoritos</Text>
          <Text style={styles.emptySubtitle}>
            Agrega mascotas a tus favoritos para verlas aquí
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Favoritos</Text>
        <Text style={styles.subtitle}>{favorites.length} mascotas</Text>
      </View>
      
      <FlatList
        data={favorites}
        renderItem={renderPet}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default FavoritesScreen;
