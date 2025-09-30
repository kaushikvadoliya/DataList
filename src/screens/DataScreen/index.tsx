import { Switch, Text, View } from 'react-native';
import React, { useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../../context/colorContext';
import { useColors } from '../../utils/color';
import DataList from '../../components/DataList';
import { users } from './type';
import styles from './style';
import DataItem from '../../components/DataItem';

const DataScreen = () => {
  const context = useContext(ThemeContext);
  const colors = useColors();

  if (!colors) return null;
  if (!context) return null;
  const { toggleTheme, theme } = context;
  return (
    <SafeAreaView
      style={[
        styles.mainContainer,
        { backgroundColor: colors.backgroundcolor },
      ]}
    >
      <View style={styles.headerContainer}>
        <Text
          style={[
            styles.headerText,
            { shadowColor: colors.black, color: colors.black },
          ]}
        >
          DataList
        </Text>
        <Switch
          ios_backgroundColor={'white'}
          trackColor={{ true: 'black' }}
          thumbColor={theme === 'light' ? 'black' : 'white'}
          onValueChange={toggleTheme}
          value={theme === 'dark'}
        />
      </View>
      <DataList
        data={users}
        renderItem={({ item }) => <DataItem user={item} />}
      />
    </SafeAreaView>
  );
};

export default DataScreen;
