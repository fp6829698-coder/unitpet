import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, TextInput } from 'react-native';
import CustomInput from '../components/ui/CustomInput';
import CustomButton from '../components/ui/CustomButton';

const PublishPetScreen = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [breed, setBreed] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const handlePublish = () => {
    if (!name || !age || !breed || !location || !description || !contactInfo) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    // TODO: Implement actual pet publishing logic
    console.log('Publish pet:', { name, age, breed, location, description, contactInfo });
    
    Alert.alert(
      'Publicar Mascota',
      '¿Estás seguro de que quieres publicar esta mascota?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Publicar',
          onPress: () => {
            Alert.alert('Éxito', 'Mascota publicada exitosamente');
            // TODO: Navigate back to home screen
            console.log('Pet published successfully');
          },
        },
      ]
    );
  };

  const handleAddImage = () => {
    Alert.alert(
      'Agregar Imagen',
      '¿Cómo quieres agregar la imagen?',
      [
        {
          text: 'Cámara',
          onPress: () => {
            // TODO: Implement camera functionality
            console.log('Open camera');
          },
        },
        {
          text: 'Galería',
          onPress: () => {
            // TODO: Implement gallery functionality
            console.log('Open gallery');
          },
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Publicar Mascota</Text>
        
        <TouchableOpacity style={styles.imagePlaceholder} onPress={handleAddImage}>
          <Text style={styles.imagePlaceholderText}>+ Agregar Foto</Text>
        </TouchableOpacity>

        <CustomInput
          placeholder="Nombre de la mascota"
          value={name}
          onChangeText={setName}
        />
        
        <CustomInput
          placeholder="Edad (ej: 2 años)"
          value={age}
          onChangeText={setAge}
        />
        
        <CustomInput
          placeholder="Raza"
          value={breed}
          onChangeText={setBreed}
        />
        
        <CustomInput
          placeholder="Ubicación"
          value={location}
          onChangeText={setLocation}
        />
        
        <View style={styles.textAreaContainer}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Describe a la mascota..."
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />
        </View>
        
        <CustomInput
          placeholder="Información de contacto"
          value={contactInfo}
          onChangeText={setContactInfo}
        />
        
        <CustomButton title="Publicar Mascota" onPress={handlePublish} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#e9ecef',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#adb5bd',
  },
  imagePlaceholderText: {
    fontSize: 16,
    color: '#6c757d',
  },
  textAreaContainer: {
    width: '100%',
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    backgroundColor: 'white',
    color: '#333',
  },
});

export default PublishPetScreen;
