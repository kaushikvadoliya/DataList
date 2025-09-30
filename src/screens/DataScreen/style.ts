import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  headerText: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '600',
    shadowOffset: { height: 6, width: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  headerContainer: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  addButton: {
    height: 40,
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    alignSelf: 'center',
    borderRadius: 14,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  input: {
    borderWidth: 1,
    paddingLeft: 10,
    paddingVertical: 14,
    borderRadius: 20,
    fontSize: 16,
  },
  inputContainer: {
    gap: 10,
    marginVertical: 20,
  },
});

export default styles;
