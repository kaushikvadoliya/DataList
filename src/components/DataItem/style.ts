import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 10,
    paddingVertical: 14,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '500',
  },
  email: {
    fontSize: 16,
    fontWeight: '400',
  },
});

export default styles;
