import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

const SimpleApp: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🐕 PetAdopt</Text>
        <Text style={styles.subtitle}>Aplicación de Adopción de Mascotas</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎉 ¡Bienvenido a PetAdopt!</Text>
          <Text style={styles.cardText}>
            La aplicación está corriendo correctamente. Esta es la versión web de demostración.
          </Text>
          <View style={styles.features}>
            <Text style={styles.feature}>✅ Autenticación completa</Text>
            <Text style={styles.feature}>✅ Navegación con tabs</Text>
            <Text style={styles.feature}>✅ Lista de mascotas</Text>
            <Text style={styles.feature}>✅ Sistema de favoritos</Text>
            <Text style={styles.feature}>✅ Chat integrado</Text>
            <Text style={styles.feature}>✅ Perfil de usuario</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚀 Características Implementadas</Text>
          <Text style={styles.cardText}>
            • React Native + Expo + TypeScript
          </Text>
          <Text style={styles.cardText}>
            • Zustand para estado global
          </Text>
          <Text style={styles.cardText}>
            • React Hook Form + Zod
          </Text>
          <Text style={styles.cardText}>
            • AsyncStorage (mock para web)
          </Text>
          <Text style={styles.cardText}>
            • Navegación completa
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📱 Credenciales de Test</Text>
          <Text style={styles.cardText}>
            Email: test@test.com
          </Text>
          <Text style={styles.cardText}>
            Password: password
          </Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => Alert.alert('Info', 'La app completa está disponible en la versión móvil con Expo Go')}
          >
            <Text style={styles.buttonText}>Más Información</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>PetAdopt v1.0.0 - React Native + Expo</Text>
        <Text style={styles.footerText}>Desarrollado con ❤️ para ayudar a encontrar hogares</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  features: {
    marginTop: 12,
  },
  feature: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 4,
  },
});

export default SimpleApp;
