import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// Mock ImagePicker for web
const ImagePicker = {
  launchImageLibraryAsync: async (options: any) => {
    // Mock implementation for web
    return {
      canceled: false,
      assets: [{
        uri: 'https://via.placeholder.com/300x200/FFB6C1/000000?Text=MockImage'
      }]
    };
  },
  MediaTypeOptions: {
    Images: 'images'
  }
};

// Esquema de validación con Zod
const petSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50, 'Máximo 50 caracteres'),
  age: z.string().min(1, 'La edad es requerida').max(20, 'Máximo 20 caracteres'),
  breed: z.string().min(1, 'La raza es requerida').max(50, 'Máximo 50 caracteres'),
  location: z.string().min(1, 'La ubicación es requerida').max(100, 'Máximo 100 caracteres'),
  type: z.enum(['perro', 'gato'], { required_error: 'El tipo es requerido' }),
  size: z.enum(['pequeño', 'mediano', 'grande'], { required_error: 'El tamaño es requerido' }),
  gender: z.enum(['macho', 'hembra'], { required_error: 'El género es requerido' }),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres').max(500, 'Máximo 500 caracteres'),
  contactInfo: z.string().min(5, 'La información de contacto es requerida').max(100, 'Máximo 100 caracteres'),
});

type PetFormData = z.infer<typeof petSchema>;

interface MultiStepFormProps {
  onComplete: (data: PetFormData, images: string[]) => void;
}

const MultiStepPublishForm: React.FC<MultiStepFormProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [selectedImages, setSelectedImages] = React.useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<PetFormData>({
    resolver: zodResolver(petSchema),
    defaultValues: {
      name: '',
      age: '',
      breed: '',
      location: '',
      type: 'perro',
      size: 'mediano',
      gender: 'macho',
      description: '',
      contactInfo: '',
    },
  });

  const totalSteps = 3;

  const pickImage = async () => {
    if (selectedImages.length >= 5) {
      Alert.alert('Límite alcanzado', 'Máximo 5 imágenes permitidas');
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImages(prev => [...prev, result.assets[0].uri]);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const nextStep = async () => {
    let isValid = false;
    
    switch (currentStep) {
      case 1:
        isValid = await trigger(['name', 'age', 'breed', 'type', 'size', 'gender']);
        break;
      case 2:
        isValid = await trigger(['description']);
        break;
      case 3:
        isValid = await trigger(['location', 'contactInfo']);
        break;
    }

    if (isValid) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        onSubmit();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data?: PetFormData) => {
    if (!data) {
      const result = handleSubmit(onSubmit)();
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onComplete(data, selectedImages);
      setIsSubmitting(false);
      Alert.alert('Éxito', 'Mascota publicada exitosamente');
    }, 2000);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Paso 1: Información Básica</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Nombre *</Text>
              <TextInput
                style={[styles.input, errors.name && styles.inputError]}
                value={control._formValues.name || ''}
                onChangeText={(text) => control._fields.name.onChange(text)}
                placeholder="Nombre de la mascota"
              />
              {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
            </View>

            <View style={styles.formRow}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Edad *</Text>
                <TextInput
                  style={[styles.input, errors.age && styles.inputError]}
                  value={control._formValues.age || ''}
                  onChangeText={(text) => control._fields.age.onChange(text)}
                  placeholder="Ej: 2 años"
                />
                {errors.age && <Text style={styles.errorText}>{errors.age.message}</Text>}
              </View>
              
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Raza *</Text>
                <TextInput
                  style={[styles.input, errors.breed && styles.inputError]}
                  value={control._formValues.breed || ''}
                  onChangeText={(text) => control._fields.breed.onChange(text)}
                  placeholder="Raza"
                />
                {errors.breed && <Text style={styles.errorText}>{errors.breed.message}</Text>}
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Tipo *</Text>
                <View style={styles.buttonGroup}>
                  {(['perro', 'gato'] as const).map((type) => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.optionButton,
                        control._formValues.type === type && styles.optionButtonSelected
                      ]}
                      onPress={() => control._fields.type.onChange(type)}
                    >
                      <Text style={[
                        styles.optionText,
                        control._formValues.type === type && styles.optionTextSelected
                      ]}>
                        {type === 'perro' ? '🐕 Perro' : '🐈 Gato'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Tamaño *</Text>
                <View style={styles.buttonGroup}>
                  {(['pequeño', 'mediano', 'grande'] as const).map((size) => (
                    <TouchableOpacity
                      key={size}
                      style={[
                        styles.optionButton,
                        control._formValues.size === size && styles.optionButtonSelected
                      ]}
                      onPress={() => control._fields.size.onChange(size)}
                    >
                      <Text style={[
                        styles.optionText,
                        control._formValues.size === size && styles.optionTextSelected
                      ]}>
                        {size.charAt(0).toUpperCase() + size.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Género *</Text>
              <View style={styles.buttonGroup}>
                {(['macho', 'hembra'] as const).map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={[
                      styles.optionButton,
                      control._formValues.gender === gender && styles.optionButtonSelected
                    ]}
                    onPress={() => control._fields.gender.onChange(gender)}
                  >
                    <Text style={[
                      styles.optionText,
                      control._formValues.gender === gender && styles.optionTextSelected
                    ]}>
                      {gender === 'macho' ? '♂️ Macho' : '♀️ Hembra'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Paso 2: Descripción</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Descripción *</Text>
              <TextInput
                style={[styles.input, styles.textArea, errors.description && styles.inputError]}
                value={control._formValues.description || ''}
                onChangeText={(text) => control._fields.description.onChange(text)}
                placeholder="Describe a la mascota, su temperamento, cuidados especiales..."
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
              {errors.description && <Text style={styles.errorText}>{errors.description.message}</Text>}
            </View>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Paso 3: Ubicación y Contacto</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Ubicación *</Text>
              <TextInput
                style={[styles.input, errors.location && styles.inputError]}
                value={control._formValues.location || ''}
                onChangeText={(text) => control._fields.location.onChange(text)}
                placeholder="Ciudad, País"
              />
              {errors.location && <Text style={styles.errorText}>{errors.location.message}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Información de Contacto *</Text>
              <TextInput
                style={[styles.input, errors.contactInfo && styles.inputError]}
                value={control._formValues.contactInfo || ''}
                onChangeText={(text) => control._fields.contactInfo.onChange(text)}
                placeholder="Email, teléfono o red social"
              />
              {errors.contactInfo && <Text style={styles.errorText}>{errors.contactInfo.message}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Imágenes ({selectedImages.length}/5)</Text>
              <View style={styles.imageGrid}>
                {selectedImages.map((image, index) => (
                  <View key={index} style={styles.imageContainer}>
                    <ImagePicker.Image source={{ uri: image }} style={styles.selectedImage} />
                    <TouchableOpacity
                      style={styles.removeImageButton}
                      onPress={() => removeImage(index)}
                    >
                      <Text style={styles.removeImageText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
                
                {selectedImages.length < 5 && (
                  <TouchableOpacity style={styles.addImageButton} onPress={pickImage}>
                    <Text style={styles.addImageText}>+ Agregar</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Paso {currentStep} de {totalSteps}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(currentStep / totalSteps) * 100}%` }]} />
        </View>
      </View>

      {renderStep()}

      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, styles.prevButton]}
          onPress={prevStep}
          disabled={currentStep === 1}
        >
          <Text style={styles.navButtonText}>Anterior</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navButton, styles.nextButton]}
          onPress={nextStep}
          disabled={isSubmitting}
        >
          <Text style={styles.navButtonText}>
            {isSubmitting ? 'Publicando...' : currentStep === totalSteps ? 'Publicar' : 'Siguiente'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  progressContainer: {
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 1,
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 2,
  },
  stepContainer: {
    padding: 20,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  halfWidth: {
    width: '48%',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  optionButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  optionButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
  },
  optionTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  imageContainer: {
    position: 'relative',
    width: 80,
    height: 80,
  },
  selectedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeImageText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addImageButton: {
    width: 80,
    height: 80,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  addImageText: {
    color: '#666',
    fontSize: 12,
    fontWeight: 'bold',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navButton: {
    padding: 15,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  prevButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  nextButton: {
    backgroundColor: '#007AFF',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
};

export default MultiStepPublishForm;
