import { createStyle } from '../../styles/themes';

const themeStyle = createStyle(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  headerText: {
    color: theme.colors.text,
    textAlign: 'center',
    fontSize: 34,
    fontWeight: '600',
  },
  text: {
    fontSize: 16,
    color: theme.colors.text,
  },
  buttonContainer: {
    backgroundColor: 'dodgerblue',
    width: '25%',
    borderRadius: 20,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    paddingVertical: 16,
    borderRadius: 20,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.surface,
  },
  inputContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  textInput: {
    paddingVertical: 16,
    borderRadius: 20,
    paddingLeft: 16,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    width: '70%',
  },
  secondContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  firstContainer: {
    flexDirection: 'row',
  },
}));

export default themeStyle;
