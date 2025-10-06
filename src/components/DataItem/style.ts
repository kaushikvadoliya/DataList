import { createStyle } from '../../styles/themes';

const themeStyle = createStyle(themes => ({
  mainContainer: {
    paddingHorizontal: 10,
    paddingVertical: 14,
    borderRadius: 20,
    justifyContent: 'space-between',
    backgroundColor: themes.colors.surface,
    marginHorizontal: 16,
    gap: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '500',
  },
  email: {
    fontSize: 16,
    fontWeight: '400',
  },
  buttonText: {
    color: themes.colors.surface,
  },
  button: {
    backgroundColor: 'dodgerblue',
    height: 40,
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    padding: 10,
    borderRadius: 14,
  },
  updateButton: {
    backgroundColor: 'grey',
    height: 40,
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    padding: 10,
    borderRadius: 14,
  },
}));

export default themeStyle;
