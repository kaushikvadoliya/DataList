/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainStack from './src/navigation/MainStack';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from './src/styles/themes';
import { Text, useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import store from './src/redux/store/store';
import { ThemeProvider as AppThemeProvider } from './src/context/colorContext';
import Config from 'react-native-config';

const App = () => {
  const colorScheme = useColorScheme();
  console.log('environment: ', JSON.stringify(Config.ENVIRONMENT, null, 4));
  console.log('Api: ', Config.API_URL);

  return (
    <Provider store={store}>
      <SafeAreaProvider style={{ flex: 1 }}>
        <ThemeProvider initialTheme={colorScheme === 'dark' ? 'dark' : 'light'}>
          <AppThemeProvider>
            <NavigationContainer>
              <Text style={{ alignSelf: 'center', paddingTop: 40 }}>
                {Config.ENVIRONMENT ? Config.ENVIRONMENT : 'Hello world'}
              </Text>
              <MainStack />
            </NavigationContainer>
          </AppThemeProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
