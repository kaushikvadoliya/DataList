import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DataScreen from '../screens/DataScreen';
import { Route } from './Route';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Route.DataScreen} component={DataScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
