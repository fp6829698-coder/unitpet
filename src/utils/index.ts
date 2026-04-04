import { Alert } from 'react-native';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; message?: string } => {
  if (password.length < 6) {
    return { isValid: false, message: 'La contraseña debe tener al menos 6 caracteres' };
  }
  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    return { 
      isValid: false, 
      message: 'La contraseña debe contener mayúsculas, minúsculas y números' 
    };
  }
  return { isValid: true };
};

export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Ahora';
  if (diffMins < 60) return `Hace ${diffMins} min`;
  if (diffHours < 24) return `Hace ${diffHours} h`;
  if (diffDays < 7) return `Hace ${diffDays} días`;
  
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const showAlert = (
  title: string,
  message: string,
  buttons?: Array<{
    text?: string;
    onPress?: () => void;
    style?: 'default' | 'cancel' | 'destructive';
  }>
) => {
  Alert.alert(title, message, buttons);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const formatAge = (age: string): string => {
  const normalizedAge = age.toLowerCase().replace(/\s+/g, '');
  if (normalizedAge.includes('año') || normalizedAge.includes('year')) {
    return age;
  }
  if (normalizedAge.includes('mes') || normalizedAge.includes('month')) {
    return age;
  }
  if (normalizedAge.includes('semana') || normalizedAge.includes('week')) {
    return age;
  }
  return `${age} años`;
};

export const getPetTypeIcon = (type: 'perro' | 'gato'): string => {
  return type === 'perro' ? '🐕' : '🐈';
};

export const getGenderIcon = (gender: 'macho' | 'hembra'): string => {
  return gender === 'macho' ? '♂️' : '♀️';
};

export const getSizeLabel = (size: 'pequeño' | 'mediano' | 'grande'): string => {
  const sizeMap = {
    pequeño: 'Pequeño',
    mediano: 'Mediano', 
    grande: 'Grande'
  };
  return sizeMap[size];
};

export const validateImageUri = (uri: string): boolean => {
  if (!uri) return false;
  return uri.startsWith('http') || uri.startsWith('file://') || uri.startsWith('data:');
};

export const createErrorLog = (error: any, context: string): void => {
  const errorData = {
    timestamp: new Date().toISOString(),
    context,
    message: error.message || 'Unknown error',
    stack: error.stack,
    additional: error
  };
  
  console.error(`[${context}] Error:`, errorData);
  
  // TODO: Send to error tracking service
};
