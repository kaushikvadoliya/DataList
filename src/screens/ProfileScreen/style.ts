import { createStyle } from '../../styles/themes';

const themeStyle = createStyle(theme => ({
  container: {
    backgroundColor: theme.colors.primary,
    flex: 1,
  },
  text: {
    color: theme.colors.surface,
    fontSize: 20,
    alignSelf: 'center',
  },
}));

export default themeStyle;
