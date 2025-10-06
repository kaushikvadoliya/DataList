import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DataScreen from '../screens/DataScreen';
import { Route } from './Route';
import ThemeProviderScreen from '../screens/ThemeProviderScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={Route.ThemeProviderScreen}
        component={ThemeProviderScreen}
      />
      <Stack.Screen name={Route.DataScreen} component={DataScreen} />
      <Stack.Screen name={Route.ProfileScreen} component={ProfileScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
