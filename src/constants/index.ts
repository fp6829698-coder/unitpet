export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',
  
  background: '#F5F5F5',
  surface: '#FFFFFF',
  border: '#E0E0E0',
  divider: '#F0F0F0',
  
  text: {
    primary: '#333333',
    secondary: '#666666',
    tertiary: '#999999',
    inverse: '#FFFFFF',
  },
  
  status: {
    available: '#34C759',
    adopted: '#FF3B30',
    pending: '#FF9500',
  },
  
  pet: {
    dog: '#007AFF',
    cat: '#5856D6',
    other: '#8E8E93',
  }
};

export const SIZES = {
  padding: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  
  margin: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  
  border: {
    radius: {
      sm: 4,
      md: 8,
      lg: 12,
      xl: 16,
      round: 9999,
    }
  },
  
  font: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  }
};

export const ANIMATIONS = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 350,
  },
  
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  }
};

export const BREAKPOINTS = {
  small: 375,
  medium: 768,
  large: 1024,
  xlarge: 1440,
};

export const API = {
  baseURL: 'https://api.petadopt.com',
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      me: '/auth/me',
    },
    pets: {
      list: '/pets',
      detail: '/pets/:id',
      create: '/pets',
      update: '/pets/:id',
      delete: '/pets/:id',
      favorite: '/pets/:id/favorite',
    },
    users: {
      profile: '/users/profile',
      pets: '/users/pets',
      favorites: '/users/favorites',
    },
    chat: {
      conversations: '/chat/conversations',
      messages: '/chat/conversations/:id/messages',
      send: '/chat/send',
    },
    adoption: {
      requests: '/adoption/requests',
      create: '/adoption/requests',
      update: '/adoption/requests/:id',
    }
  },
  timeout: 10000,
};

export const STORAGE_KEYS = {
  authToken: 'authToken',
  user: 'user',
  favorites: 'favorites',
  settings: 'settings',
  onboarding: 'onboarding',
};

export const VALIDATION = {
  email: {
    required: 'El email es requerido',
    invalid: 'El email no es válido',
  },
  password: {
    required: 'La contraseña es requerida',
    minLength: 'Mínimo 6 caracteres',
    strong: 'Debe contener mayúsculas, minúsculas y números',
  },
  name: {
    required: 'El nombre es requerido',
    minLength: 'Mínimo 2 caracteres',
    maxLength: 'Máximo 50 caracteres',
  },
  pet: {
    name: {
      required: 'El nombre de la mascota es requerido',
      maxLength: 'Máximo 50 caracteres',
    },
    age: {
      required: 'La edad es requerida',
      maxLength: 'Máximo 20 caracteres',
    },
    breed: {
      required: 'La raza es requerida',
      maxLength: 'Máximo 50 caracteres',
    },
    description: {
      required: 'La descripción es requerida',
      minLength: 'Mínimo 10 caracteres',
      maxLength: 'Máximo 500 caracteres',
    },
    location: {
      required: 'La ubicación es requerida',
      maxLength: 'Máximo 100 caracteres',
    },
    contact: {
      required: 'La información de contacto es requerida',
      minLength: 'Mínimo 5 caracteres',
      maxLength: 'Máximo 100 caracteres',
    },
  }
};

export const PET_TYPES = {
  PERRO: 'perro',
  GATO: 'gato',
} as const;

export const PET_SIZES = {
  PEQUEÑO: 'pequeño',
  MEDIANO: 'mediano',
  GRANDE: 'grande',
} as const;

export const PET_GENDERS = {
  MACHO: 'macho',
  HEMBRA: 'hembra',
} as const;

export const ADOPTION_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
} as const;

export const NAVIGATION = {
  screens: {
    AUTH: {
      LOGIN: 'Login',
      REGISTER: 'Register',
    },
    MAIN: {
      HOME: 'Home',
      SEARCH: 'Search',
      PUBLISH: 'Publish',
      CHAT: 'Chat',
      PROFILE: 'Profile',
      FAVORITES: 'Favorites',
    },
    DETAILS: {
      PET_DETAIL: 'PetDetail',
      CHAT_DETAIL: 'ChatDetail',
      EDIT_PROFILE: 'EditProfile',
    }
  }
};

export const MOCK_DATA = {
  user: {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan.perez@email.com',
    avatar: 'https://via.placeholder.com/100x100/007AFF/FFFFFF?Text=JP',
    bio: 'Amante de los animales buscando darles un hogar',
    location: 'Madrid, España',
    phone: '+34 600 000 000',
  },
  
  pets: [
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
      description: 'Luna es una perrita muy juguetona y cariñosa',
      contactInfo: 'juan.perez@email.com',
      publishedAt: new Date().toISOString(),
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
      description: 'Max es un perro enérgico y le encanta jugar',
      contactInfo: 'maria.garcia@email.com',
      publishedAt: new Date().toISOString(),
    },
  ],
  
  messages: [
    'Hola, me interesa tu mascota',
    '¿Sigue disponible para adopción?',
    '¿Qué cuidados especiales necesita?',
    '¿Podemos vernos para conocerla?',
    'Tengo experiencia con esta raza',
  ]
};
