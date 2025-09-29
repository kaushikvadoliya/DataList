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
  flatList: {
    gap: 14,
    marginTop: 20,
  },
  mainContainer: {
    flex: 1,
  },
});

export default styles;
