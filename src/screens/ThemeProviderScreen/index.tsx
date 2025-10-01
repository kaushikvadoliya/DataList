import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useStyleThemed } from './themes';
import styles from './style';
import {
  useTheme,
  useThemeDispatch,
} from '@pavelgric/react-native-theme-provider';
import { SafeAreaView } from 'react-native-safe-area-context';

const ThemeProviderScreen = () => {
  const themeStyles = useStyleThemed(styles);
  const { selectedTheme } = useTheme();
  const { setTheme } = useThemeDispatch();

  return (
    <SafeAreaView>
      <View style={themeStyles.container}>
        <Text style={themeStyles.text}>Hello world</Text>
      </View>
      <TouchableOpacity
        style={themeStyles.button}
        onPress={() => {
          const nextTheme = selectedTheme === 'dark' ? 'light' : 'dark';
          setTheme(nextTheme);
        }}
      >
        <Text style={themeStyles.buttonText}>Change theme</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default ThemeProviderScreen;
