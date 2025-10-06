import { initThemeProvider } from '@pavelgric/react-native-theme-provider';
type colorTheme = {
  colors: {
    primary: string;
    surface: string;
    text: string;
  };
};

const lightTheme: colorTheme = {
  colors: {
    primary: '#f5f5f5',
    surface: 'white',
    text: 'black',
  },
};

const darkTheme: colorTheme = {
  colors: {
    primary: '#202020',
    surface: 'black',
    text: 'white',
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
