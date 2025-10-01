import { initThemeProvider } from '@pavelgric/react-native-theme-provider';

const lightTheme = {
  colors: {
    primary: 'lightgrey',
    surface: 'black',
  },
};

const darkTheme = {
  colors: {
    primary: 'dimgrey',
    surface: 'white',
  },
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export const {
  createUseStyle,
  createStyle,
  useTheme,
  useThemeDispatch,
  ThemeProvider,
  useStyle: useStyleThemed,
  useStyleWithParams: useStyleThemedWithParams,
} = initThemeProvider({ themes, initialTheme: 'light' });
