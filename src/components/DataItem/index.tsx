import { View, Text } from 'react-native';
import React from 'react';
import { User } from '../../screens/DataScreen/type';
import { useColors } from '../../utils/color';
import styles from './style';

type DataType = {
  user: User;
};

const DataItem = ({ user }: DataType) => {
  const colors = useColors();

  if (!colors) return null;
  return (
    <View style={[styles.mainContainer, { backgroundColor: colors.white }]}>
      <Text style={[styles.name, { color: colors.black }]}>{user.name}</Text>
      <Text style={[styles.email, { color: colors.black }]}>{user.email}</Text>
    </View>
  );
};

export default DataItem;
