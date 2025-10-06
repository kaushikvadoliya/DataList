import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { useStyleThemed } from '../../styles/themes';
import styles from './style';
import {
  useTheme,
  useThemeDispatch,
} from '@pavelgric/react-native-theme-provider';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const ThemeProviderScreen = () => {
  const themeStyles = useStyleThemed(styles);
  const { selectedTheme } = useTheme();
  const { setTheme } = useThemeDispatch();
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={themeStyles.container}>
      <View>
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
      <Button
        onPress={() => navigation.navigate(Route.ProfileScreen)}
        title="next page"
      />
    </SafeAreaView>
  );
};
export default ThemeProviderScreen;
