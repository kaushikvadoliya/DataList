import { useContext } from 'react';
import { ThemeContext } from '../context/colorContext';

export const useColors = () => {
  const context = useContext(ThemeContext);
  if (!context) return null;

  const { theme } = context;

  if (theme === 'light') {
    return {
      backgroundcolor: 'lightgrey',
      white: 'white',
      grey: 'grey',
      black: 'black',
      lightgrey: 'lightgrey',
    };
  } else {
    return {
      backgroundcolor: 'darkgrey',
      white: 'black',
      grey: 'darkgrey',
      black: 'white',
      lightgrey: 'grey',
    };
  }
};
