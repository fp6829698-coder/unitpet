import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, ScrollView, TouchableOpacity, Modal } from 'react-native';
import PetCard from '../components/PetCard';
import ConfirmationModal from '../components/ConfirmationModal';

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

const HomeScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredPets, setFilteredPets] = useState(mockPets);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: 'todos' as 'todos' | 'perro' | 'gato',
    size: 'todos' as 'todos' | 'pequeño' | 'mediano' | 'grande',
    gender: 'todos' as 'todos' | 'macho' | 'hembra',
  });

  const applyFilters = () => {
    let filtered = mockPets.filter(pet =>
      pet.name.toLowerCase().includes(searchText.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchText.toLowerCase()) ||
      pet.location.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filters.type !== 'todos') {
      filtered = filtered.filter(pet => pet.type === filters.type);
    }

    if (filters.size !== 'todos') {
      filtered = filtered.filter(pet => pet.size === filters.size);
    }

    if (filters.gender !== 'todos') {
      filtered = filtered.filter(pet => pet.gender === filters.gender);
    }

    setFilteredPets(filtered);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      type: 'todos',
      size: 'todos',
      gender: 'todos',
    });
    setSearchText('');
    setFilteredPets(mockPets);
    setShowFilters(false);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    applyFilters();
  };

  const handlePetPress = (pet: Pet) => {
    console.log('Pet pressed:', pet.name);
    // TODO: Navigate to pet detail screen
  };

  const renderPet = ({ item }: { item: Pet }) => (
    <PetCard pet={item} onPress={handlePetPress} />
  );

  const FilterOption = ({ label, value, current }: { label: string; value: string; current: string }) => (
    <TouchableOpacity
      style={[
        styles.filterOption,
        current === value && styles.filterOptionSelected
      ]}
      onPress={() => {
        if (label === 'Tipo') {
          setFilters({ ...filters, type: value as any });
        } else if (label === 'Tamaño') {
          setFilters({ ...filters, size: value as any });
        } else if (label === 'Género') {
          setFilters({ ...filters, gender: value as any });
        }
      }}
    >
      <Text style={[
        styles.filterOptionText,
        current === value && styles.filterOptionTextSelected
      ]}>
        {value === 'todos' ? 'Todos' : value.charAt(0).toUpperCase() + value.slice(1)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mascotas Disponibles</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nombre, raza o ubicación..."
            value={searchText}
            onChangeText={handleSearch}
          />
          <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)}>
            <Text style={styles.filterButtonText}>🔍 Filtros</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <FlatList
        data={filteredPets}
        renderItem={renderPet}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron mascotas</Text>
            <Text style={styles.emptySubtext}>Intenta ajustar los filtros o la búsqueda</Text>
          </View>
        }
      />

      <Modal
        transparent
        animationType="slide"
        visible={showFilters}
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filtros</Text>
              <TouchableOpacity onPress={() => setShowFilters(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Tipo</Text>
                <View style={styles.filterOptions}>
                  <FilterOption label="Tipo" value="todos" current={filters.type} />
                  <FilterOption label="Tipo" value="perro" current={filters.type} />
                  <FilterOption label="Tipo" value="gato" current={filters.type} />
                </View>
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Tamaño</Text>
                <View style={styles.filterOptions}>
                  <FilterOption label="Tamaño" value="todos" current={filters.size} />
                  <FilterOption label="Tamaño" value="pequeño" current={filters.size} />
                  <FilterOption label="Tamaño" value="mediano" current={filters.size} />
                  <FilterOption label="Tamaño" value="grande" current={filters.size} />
                </View>
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Género</Text>
                <View style={styles.filterOptions}>
                  <FilterOption label="Género" value="todos" current={filters.gender} />
                  <FilterOption label="Género" value="macho" current={filters.gender} />
                  <FilterOption label="Género" value="hembra" current={filters.gender} />
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
                <Text style={styles.clearButtonText}>Limpiar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.applyButton} onPress={applyFilters}>
                <Text style={styles.applyButtonText}>Aplicar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    marginBottom: 16,
  },
  searchContainer: {
    gap: 12,
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  filterButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  filterButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalClose: {
    fontSize: 24,
    color: '#666',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  filterSection: {
    marginBottom: 24,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterOption: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  filterOptionSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterOptionText: {
    fontSize: 14,
    color: '#666',
  },
  filterOptionTextSelected: {
    color: 'white',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  clearButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  applyButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default HomeScreen;
