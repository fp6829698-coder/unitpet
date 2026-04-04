# 📁 Estructura de Carpetas - PetAdopt

## 🏗️ Organización del Proyecto

El proyecto sigue una arquitectura limpia y escalable con separación clara de responsabilidades:

```
C:\Users\VICTUS\CascadeProjects\
├── 📄 App.tsx                    # Entry point principal
├── 📄 README.md                  # Documentación del proyecto
├── 📄 package.json               # Dependencias y scripts
├── 📄 tsconfig.json              # Configuración de TypeScript
├── 📄 babel.config.js            # Configuración de Babel
├── 📄 metro.config.js            # Configuración de Metro bundler
├── 📄 app.json                   # Configuración de Expo
└── 📂 src/                       # Código fuente principal
    ├── 📂 components/            # Componentes UI reutilizables
    │   ├── 📂 ui/                # Componentes UI básicos
    │   │   ├── 📄 CustomInput.tsx
    │   │   └── 📄 CustomButton.tsx
    │   ├── 📄 PetCard.tsx
    │   ├── 📄 PetCardWithFavorites.tsx
    │   ├── 📄 MultiStepPublishForm.tsx
    │   ├── 📄 ConfirmationModal.tsx
    │   └── 📄 index.ts            # Export de componentes
    ├── 📂 contexts/              # Contextos de React
    │   └── 📄 AuthContext.tsx    # Contexto de autenticación
    ├── 📂 navigation/            # Configuración de navegación
    │   ├── 📄 RootNavigator.tsx  # Navegador raíz
    │   ├── 📄 AuthNavigator.tsx  # Navegación de autenticación
    │   └── 📄 AppNavigator.tsx   # Navegación principal de la app
    ├── 📂 screens/               # Pantallas de la aplicación
    │   ├── 📂 auth/              # Pantallas de autenticación
    │   │   ├── 📄 LoginScreen.tsx
    │   │   └── 📄 RegisterScreen.tsx
    │   ├── 📄 HomeScreen.tsx
    │   ├── 📄 PetDetailScreen.tsx
    │   ├── 📄 PublishPetScreen.tsx
    │   ├── 📄 UserProfileScreen.tsx
    │   ├── 📄 ChatScreen.tsx
    │   ├── 📄 FavoritesScreen.tsx
    │   └── 📄 index.ts           # Export de screens
    ├── 📂 store/                 # Estado global (Zustand)
    │   └── 📄 favoritesStore.ts  # Store de favoritos
    ├── 📂 types/                 # Definiciones de tipos TypeScript
    │   └── 📄 index.ts           # Tipos principales
    ├── 📂 hooks/                 # Hooks personalizados
    │   └── 📄 index.ts           # Hooks reutilizables
    ├── 📂 utils/                 # Utilidades y helpers
    │   └── 📄 index.ts           # Funciones utilitarias
    ├── 📂 services/              # Servicios de API
    │   └── 📄 api.ts             # Cliente API y Mock API
    └── 📂 constants/             # Constantes de la aplicación
        └── 📄 index.ts           # Colores, tamaños, etc.
```

## 🎯 Propósito de Cada Carpeta

### 📂 **components/**
Contiene todos los componentes UI reutilizables:
- **ui/**: Componentes básicos (inputs, buttons)
- **Componentes complejos**: PetCard, modales, formularios

### 📂 **contexts/**
Manejo de estado global con React Context:
- **AuthContext**: Autenticación y sesión de usuario

### 📂 **navigation/**
Configuración completa de React Navigation:
- **RootNavigator**: Manejo condicional de rutas
- **AuthNavigator**: Stack de autenticación
- **AppNavigator**: Bottom tabs y nested navigation

### 📂 **screens/**
Todas las pantallas de la aplicación:
- **auth/**: Login y registro
- **Screens principales**: Home, perfil, chat, etc.

### 📂 **store/**
Estado global con Zustand:
- **favoritesStore**: Manejo de favoritos con persistencia

### 📂 **types/**
Definiciones de tipos TypeScript:
- Interfaces para Pet, User, Message, etc.
- Tipos de API y respuestas

### 📂 **hooks/**
Hooks personalizados y reutilizables:
- **useDebounce**: Para búsquedas con delay
- **usePlatform**: Detección de plataforma
- **useAsyncStorage**: Manejo de almacenamiento

### 📂 **utils/**
Funciones utilitarias y helpers:
- Validaciones, formateo, utilidades varias
- Manejo de errores y logging

### 📂 **services/**
Servicios de comunicación con API:
- Cliente HTTP configurado
- Mock API para desarrollo
- Manejo de errores y timeouts

### 📂 **constants/**
Constantes y configuración:
- Colores, tamaños, animaciones
- Endpoints de API
- Validaciones y mensajes de error

## 🔄 Flujo de Datos

```
📱 Screens → 🎯 Hooks → 🏪 Store/Context → 🌐 Services → 💾 AsyncStorage
     ↓           ↓            ↓              ↓           ↓
   Types ← Utils ← Constants ← Mock API ← AsyncStorage
```

## 📦 Import Patterns

### ✅ **Imports Correctos**
```typescript
// Tipos
import { Pet, User } from '../types';

// Componentes
import PetCard from '../components/PetCard';

// Hooks
import { useDebounce } from '../hooks';

// Store
import { useFavoritesStore } from '../store/favoritesStore';

// Utils
import { validateEmail } from '../utils';

// Constants
import { COLORS } from '../constants';
```

### 🎯 **Principios de Diseño**

1. **Separación de responsabilidades**: Cada carpeta tiene un propósito claro
2. **Componentes reutilizables**: Todo lo que se puede reutilizar va a `components/`
3. **Tipado fuerte**: Todos los tipos en `types/`
4. **Estado centralizado**: Zustand para estado global, Context para auth
5. **Servicios aislados**: Lógica de API separada de UI
6. **Constantes centralizadas**: Configuración en un solo lugar

## 🚀 **Beneficios de esta Estructura**

- ✅ **Escalabilidad**: Fácil agregar nuevas funcionalidades
- ✅ **Mantenibilidad**: Código organizado y predecible
- ✅ **Testing**: Cada módulo se puede testear independientemente
- ✅ **Colaboración**: Estructura clara para equipos
- ✅ **Performance**: Imports optimizados y lazy loading posible

---

**🎯 Esta estructura sigue las mejores prácticas de desarrollo React Native + Expo y facilita el crecimiento del proyecto a largo plazo.**
