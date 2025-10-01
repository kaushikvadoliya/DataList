/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StackNavigation from './src/navigation/StackNavigation';
import { ThemeProvider } from './src/screens/ThemeProviderScreen/themes';
import { useColorScheme } from 'react-native';

const App = () => {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <ThemeProvider initialTheme={colorScheme === 'dark' ? 'dark' : 'light'}>
        <NavigationContainer>
          <StackNavigation />
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

export default App;
