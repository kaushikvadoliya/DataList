/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { ReactNode } from 'react';
import { useColors } from '../../utils/color';
import styles from './style';

type DataType = {
  onPress: () => void;
  children: ReactNode;
};

const DataItem = ({ onPress, children }: DataType) => {
  const colors = useColors();

  if (!colors) return null;
  return (
    <View style={[styles.mainContainer, { backgroundColor: colors.white }]}>
      {children}
      <TouchableOpacity
        style={{
          backgroundColor: colors.black,
          height: 40,
          width: 70,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 10,
          borderRadius: 14,
        }}
        onPress={onPress}
      >
        <Text style={{ color: colors.white }}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DataItem;
