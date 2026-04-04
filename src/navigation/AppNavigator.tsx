import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import PublishPetScreen from '../screens/PublishPetScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import PetDetailScreen from '../screens/PetDetailScreen';
import ChatScreen from '../screens/ChatScreen';

export type AppStackParamList = {
  Home: undefined;
  PetDetail: { pet: any };
  PublishPet: undefined;
  Chat: { userName: string; petName: string };
};

export type TabParamList = {
  HomeStack: undefined;
  Publish: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const HomeStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="PetDetail" 
        component={PetDetailScreen}
        options={{ title: 'Detalle de Mascota' }}
      />
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{ title: 'Chat' }}
      />
    </Stack.Navigator>
  );
};

const TabIcon = ({ focused, name }: { focused: boolean; name: string }) => {
  const icons: { [key: string]: { active: string; inactive: string } } = {
    HomeStack: { active: '🏠', inactive: '🏠' },
    Publish: { active: '➕', inactive: '➕' },
    Profile: { active: '👤', inactive: '👤' },
  };

  return (
    <Text style={{ fontSize: 20, color: focused ? '#007AFF' : 'gray' }}>
      {icons[name]?.[focused ? 'active' : 'inactive'] || '📱'}
    </Text>
  );
};

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => (
          <TabIcon focused={focused} name={route.name} />
        ),
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="HomeStack" 
        component={HomeStack}
        options={{ title: 'Inicio' }}
      />
      <Tab.Screen 
        name="Publish" 
        component={PublishPetScreen}
        options={{ title: 'Publicar' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={UserProfileScreen}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
