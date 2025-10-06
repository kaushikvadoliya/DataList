/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { ReactNode } from 'react';
import { useStyleThemed } from '../../styles/themes';
import themeStyle from './style';

type DataType = {
  onPress: () => void;
  children: ReactNode;
  onUpdate: () => void;
};

const DataItem = ({ onPress, children, onUpdate }: DataType) => {
  const styles = useStyleThemed(themeStyle);
  return (
    <View style={[styles.mainContainer]}>
      {children}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.updateButton} onPress={onUpdate}>
          <Text style={styles.buttonText}>update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DataItem;
