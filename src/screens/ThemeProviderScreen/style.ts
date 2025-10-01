import { createStyle } from './themes';

const styles = createStyle(themes => ({
  container: {
    backgroundColor: themes.colors.primary,
    flex: 1,
    marginHorizontal: 16,
  },
  text: {
    color: themes.colors.surface,
    alignSelf: 'center',
  },
  button: {
    paddingHorizontal: 10,
    borderRadius: 10,
    paddingVertical: 14,
    backgroundColor: 'dodgerblue',
    width: 150,
    alignSelf: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    alignSelf: 'center',
  },
}));

export default styles;
