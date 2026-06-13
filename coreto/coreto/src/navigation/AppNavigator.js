import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Text } from 'react-native';

import FeedScreen from '../screens/FeedScreen';
import DetalheScreen from '../screens/DetalheScreen';
import FormularioScreen from '../screens/FormularioScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack que contém o Feed e as telas de detalhe/formulário
function FeedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#7C3AED' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={({ navigation }) => ({
          title: '🎵 Coreto',
          headerRight: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate('Formulario')}
              style={{ marginRight: 16 }}
            >
              <Text style={{ color: '#fff', fontSize: 28, fontWeight: '300' }}>+</Text>
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="Detalhe"
        component={DetalheScreen}
        options={{ title: 'Detalhes do evento' }}
      />
      <Stack.Screen
        name="Formulario"
        component={FormularioScreen}
        options={({ route }) => ({
          title: route.params?.evento ? 'Editar evento' : 'Novo evento',
        })}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#7C3AED',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: { borderTopColor: '#eee' },
        }}
      >
        <Tab.Screen
          name="Inicio"
          component={FeedStack}
          options={{ tabBarLabel: 'Eventos', tabBarIcon: () => <Text>🎵</Text> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
