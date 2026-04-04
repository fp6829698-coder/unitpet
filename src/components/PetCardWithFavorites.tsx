import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { useFavoritesStore } from '../../store/favoritesStore';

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

interface PetCardProps {
  pet: Pet;
  onPress: (pet: Pet) => void;
}

const PetCard: React.FC<PetCardProps> = ({ pet, onPress }) => {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const [scaleAnim] = React.useState(new Animated.Value(1));

  const handlePress = () => {
    onPress(pet);
  };

  const handleFavoritePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    toggleFavorite(pet);
  };

  const favoriteScale = {
    transform: [{ scale: scaleAnim }]
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <Animated.Image 
        source={{ uri: pet.image }} 
        style={styles.image}
        defaultSource={{ uri: 'https://via.placeholder.com/300x200/cccccc/000000?Text=Loading' }}
      />
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{pet.name}</Text>
          <TouchableOpacity 
            style={styles.favoriteButton} 
            onPress={handleFavoritePress}
            activeOpacity={0.7}
          >
            <Animated.Text style={[styles.favoriteIcon, favoriteScale]}>
              {isFavorite(pet.id) ? '❤️' : '🤍'}
            </Animated.Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.details}>{pet.age} • {pet.breed}</Text>
        <Text style={styles.location}>📍 {pet.location}</Text>
        <View style={styles.tags}>
          <Text style={[styles.tag, styles.typeTag]}>
            {pet.type === 'perro' ? '🐕 Perro' : '🐈 Gato'}
          </Text>
          <Text style={[styles.tag, styles.sizeTag]}>
            {pet.size === 'pequeño' ? 'Pequeño' : pet.size === 'mediano' ? 'Mediano' : 'Grande'}
          </Text>
          <Text style={[styles.tag, styles.genderTag]}>
            {pet.gender === 'macho' ? '♂️ Macho' : '♀️ Hembra'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  favoriteButton: {
    padding: 4,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  details: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  location: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    fontSize: 11,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  typeTag: {
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
  },
  sizeTag: {
    backgroundColor: '#f3e5f5',
    color: '#7b1fa2',
  },
  genderTag: {
    backgroundColor: '#e8f5e8',
    color: '#2e7d32',
  },
});

export default PetCard;
