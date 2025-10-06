import { View, Text } from 'react-native';
import React from 'react';
import { useStyleThemed } from '../../styles/themes';
import themeStyle from './style';

const ProfileScreen = () => {
  const styles = useStyleThemed(themeStyle);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>hello world</Text>
    </View>
  );
};

export default ProfileScreen;
