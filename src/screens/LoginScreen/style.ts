import { createStyle } from '../../styles/themes';

const themeStyle = createStyle(theme => ({
  textInput: {
    paddingVertical: 16,
    borderRadius: 20,
    paddingLeft: 16,
    fontSize: 16,
    backgroundColor: theme.colors.surface,
  },
  mainContainer: {
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    flex: 1,
  },
  inputContainer: {
    gap: 16,
    width: '100%',
  },
  loginText: {
    fontSize: 34,
    color: theme.colors.text,
    marginBlock: 30,
    fontWeight: '600',
  },
  buttonContainer: {
    backgroundColor: 'dodgerblue',
    width: '100%',
    borderRadius: 20,
    marginTop: 30,
  },
  buttonText: {
    paddingVertical: 16,
    borderRadius: 20,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.surface,
  },
}));

export default themeStyle;
