import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppStackParamList } from '../navigation/AppNavigator';
import CustomButton from '../components/ui/CustomButton';

interface Pet {
  id: string;
  name: string;
  age: string;
  breed: string;
  image: string;
  location: string;
  description: string;
  owner: string;
  ownerContact: string;
}

interface PetDetailScreenProps {
  route: RouteProp<AppStackParamList, 'PetDetail'>;
  navigation: StackNavigationProp<AppStackParamList, 'PetDetail'>;
}

const PetDetailScreen: React.FC<PetDetailScreenProps> = ({ route }) => {
  const { pet } = route.params;

  const handleAdoptionRequest = () => {
    Alert.alert(
      'Solicitud de Adopción',
      `¿Estás seguro de que quieres solicitar la adopción de ${pet.name}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Solicitar',
          onPress: () => {
            // TODO: Implement actual adoption request logic
            console.log('Adoption request for:', pet.name);
            Alert.alert('Éxito', 'Tu solicitud de adopción ha sido enviada');
          },
        },
      ]
    );
  };

  const handleContactOwner = () => {
    Alert.alert(
      'Contactar Dueño',
      `¿Quieres contactar al dueño de ${pet.name}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Contactar',
          onPress: () => {
            // TODO: Navigate to chat screen
            console.log('Contact owner for:', pet.name);
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: pet.image }} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{pet.name}</Text>
          <Text style={styles.details}>{pet.age} • {pet.breed}</Text>
          <Text style={styles.location}>📍 {pet.location}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>{pet.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información del Dueño</Text>
          <Text style={styles.ownerName}>{pet.owner}</Text>
          <Text style={styles.ownerContact}>{pet.ownerContact}</Text>
        </View>

        <View style={styles.actions}>
          <CustomButton
            title="Solicitar Adopción"
            onPress={handleAdoptionRequest}
          />
          <CustomButton
            title="Contactar Dueño"
            onPress={handleContactOwner}
            variant="secondary"
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  details: {
    fontSize: 18,
    color: '#666',
    marginBottom: 4,
  },
  location: {
    fontSize: 16,
    color: '#999',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
  },
  ownerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  ownerContact: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    marginTop: 32,
  },
});

export default PetDetailScreen;
