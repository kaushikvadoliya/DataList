import { StyleSheet, Switch, Text, View } from 'react-native';
import React, { useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../../context/colorContext';
import { useColors } from '../../utils/color';
import DataList from '../../components/DataList';
import { users } from './type';

const DataScreen = () => {
  const context = useContext(ThemeContext);
  const colors = useColors();

  if (!colors) return null;

  if (!context) return null;
  const { toggleTheme, theme } = context;

  const styles = StyleSheet.create({
    headerText: {
      textAlign: 'center',
      fontSize: 28,
      color: colors.black,
      fontWeight: '600',
      shadowOffset: { height: 6, width: 6 },
      shadowOpacity: 0.5,
      shadowColor: colors.black,
      shadowRadius: 5,
    },
    headerContainer: {
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
    mainContainer: {
      flex: 1,
      backgroundColor: colors.backgroundcolor,
    },
  });

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>DataList</Text>
        <Switch
          ios_backgroundColor={'white'}
          trackColor={{ true: 'black' }}
          thumbColor={theme === 'light' ? 'black' : 'white'}
          onValueChange={toggleTheme}
          value={theme === 'dark'}
        />
      </View>
      <DataList data={users} />
    </SafeAreaView>
  );
};

export default DataScreen;
