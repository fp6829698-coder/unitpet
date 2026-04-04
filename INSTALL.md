# 🐕 PetAdopt - Guía de Instalación y Desarrollo

## 📋 Requisitos Previos

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0 o **yarn**
- **Expo CLI** global: `npm install -g @expo/cli`
- **Expo Go** app en tu dispositivo (opcional)

## 🚀 Instalación Rápida

### 1. Clonar el Repositorio
```bash
git clone <repository-url>
cd petadopt
```

### 2. Instalar Dependencias
```bash
npm install
# o con yarn
yarn install
```

### 3. Iniciar el Proyecto
```bash
npm start
# o con yarn
yarn start
```

### 4. Escanear el Código QR
- Abre la app **Expo Go** en tu dispositivo
- Escanea el código QR que aparece en la terminal
- La aplicación se cargará automáticamente

## 📱 Plataformas Soportadas

| Plataforma | Comando | Estado |
|-----------|---------|--------|
| **iOS** | `npm run ios` | ✅ Soportado |
| **Android** | `npm run android` | ✅ Soportado |
| **Web** | `npm run web` | ✅ Soportado |

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm start          # Iniciar servidor de desarrollo
npm run android    # Ejecutar en Android
npm run ios        # Ejecutar en iOS
npm run web        # Ejecutar en navegador

# Build
npm run build      # Build para producción
npm run build:android  # Build APK Android
npm run build:ios      # Build iOS

# Calidad
npm run lint       # Análisis de código
npm run lint:fix   # Corregir automáticamente
npm run type-check # Verificación de tipos

# Testing
npm test           # Ejecutar tests
npm run test:watch # Tests en modo watch
npm run test:coverage # Tests con cobertura

# Utilidades
npm run clean      # Limpiar caché de Expo
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/     # Componentes UI reutilizables
├── contexts/       # Contextos de React (Auth)
├── navigation/     # Configuración de navegación
├── screens/        # Pantallas de la app
├── store/          # Estado global (Zustand)
├── types/          # Tipos TypeScript
├── hooks/          # Hooks personalizados
├── utils/          # Utilidades y helpers
├── services/       # Servicios de API
└── constants/      # Constantes de la app
```

## 🔧 Configuración del Entorno

### Variables de Entorno
Crea un archivo `.env` en la raíz:
```env
API_URL=https://api.petadopt.com
ENVIRONMENT=development
```

### Configuración de TypeScript
El proyecto usa **TypeScript** con configuración estricta:
- Tipado fuerte en todas las interfaces
- Path aliases configurados (`@/` para `src/`)
- Soporte para imports absolutos

### ESLint y Prettier
Configuración automática con:
- **ESLint** para análisis de código
- **Prettier** para formateo
- **React Native** rules predefinidas

## 📦 Dependencias Principales

### Core
- **React Native 0.76** + **Expo SDK 52**
- **TypeScript** para tipado seguro
- **React Navigation 6** para navegación

### Estado y Formularios
- **Zustand** para estado global
- **React Hook Form + Zod** para formularios
- **AsyncStorage** para persistencia

### UI y Animaciones
- **React Native Reanimated** para animaciones
- **lucide-react-native** para iconos
- **Expo Image Picker** para imágenes

## 🧪 Testing

El proyecto incluye configuración completa para testing:

```bash
# Ejecutar todos los tests
npm test

# Tests en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

### Configuración de Jest
- Mocks automáticos para módulos nativos
- Coverage del 70% mínimo
- Soporte para TypeScript

## 🏃‍♂️ Desarrollo

### Flujo de Trabajo
1. **Crear feature branch**: `git checkout -b feature/nueva-funcionalidad`
2. **Desarrollar** con hot reload
3. **Ejecutar tests**: `npm test`
4. **Verificar tipos**: `npm run type-check`
5. **Hacer commit** con mensaje descriptivo
6. **Push y crear PR**

### Code Style
- **TypeScript** con tipado estricto
- **Componentes funcionales** con hooks
- **Imports organizados** por tipo
- **Nombres descriptivos** para variables y funciones

### Comandos Útiles
```bash
# Limpiar caché
npm run clean

# Verificar tipos
npm run type-check

# Analizar código
npm run lint

# Corregir automáticamente
npm run lint:fix
```

## 🐛 Debugging

### React Native Debugger
1. Instala **React Native Debugger**
2. Inicia la app con `npm start`
3. Abre React Native Debugger
4. Conecta automáticamente

### Console Logs
```typescript
// Importar desde utils
import { createErrorLog } from '@/utils';

// Usar en código
createErrorLog(error, 'LoginScreen');
```

## 📱 Build y Deploy

### Android
```bash
# Build APK
npm run build:android

# Build AAB (para Play Store)
expo build:android --type apk
```

### iOS
```bash
# Build para App Store
npm run build:ios

# Build IPA
expo build:ios --type archive
```

### Web
```bash
# Build para web
npm run build

# Deploy a Vercel/Netlify
npm run web
```

## 🔐 Credenciales de Test

Para desarrollo rápido:
- **Email**: `test@test.com`
- **Password**: `password`

## 📚 Documentación Adicional

- [Documentación de React Native](https://reactnative.dev/)
- [Documentación de Expo](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)

## 🤝 Contribuir

1. Fork del proyecto
2. Crear feature branch
3. Hacer commits con mensajes claros
4. Push al branch
5. Crear Pull Request

## 📞 Soporte

- **Issues**: Reportar bugs en GitHub Issues
- **Discussions**: Para preguntas y sugerencias
- **Email**: support@petadopt.com

---

**🎯 ¡Listo para empezar a desarrollar!**
