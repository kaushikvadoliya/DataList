import { Switch, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../../context/colorContext';
import { useColors } from '../../utils/color';
import DataList from '../../components/DataList';
import { users, User } from './type';
import styles from './style';
import { useDataList } from '../../hooks/useDataList';
import { TextInput } from 'react-native';
import Skeleton from '../../components/Skeleton';

const DataScreen = () => {
  const context = useContext(ThemeContext);
  const colors = useColors();
  const { listData, remove, add } = useDataList<User>(users);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 50000);
  }, []);

  if (!colors) return null;
  if (!context) return null;
  const { toggleTheme, theme } = context;

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
    };
    add(newItem);
    setEmail('');
    setName('');
    setPhone('');
  };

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
      </View>
      <Switch
        ios_backgroundColor={'white'}
        trackColor={{ true: 'black' }}
        thumbColor={theme === 'light' ? 'black' : 'white'}
        onValueChange={toggleTheme}
        value={theme === 'dark'}
      />
      <View style={styles.inputContainer}>
        <TextInput
          value={name}
          placeholder="Enter the name "
          style={[styles.input, { borderColor: colors.black }]}
          placeholderTextColor={colors.black}
          onChangeText={setName}
        />
        <TextInput
          value={email}
          placeholder="Enter the email"
          style={[styles.input, { borderColor: colors.black }]}
          placeholderTextColor={colors.black}
          onChangeText={setEmail}
        />
        <TextInput
          value={phone}
          placeholder="Enter the phone"
          style={[styles.input, { borderColor: colors.black }]}
          placeholderTextColor={colors.black}
          onChangeText={setPhone}
        />
      </View>
      <TouchableOpacity
        onPress={addItem}
        style={[styles.addButton, { backgroundColor: colors.black }]}
      >
        <Text style={{ color: colors.white }}>Add Data</Text>
      </TouchableOpacity>
      {loading ? (
        <Skeleton />
      ) : (
        <DataList<User>
          data={listData}
          renderListItem={({ item, index }) => (
            <View key={index}>
              <Text style={{ color: colors.black }}>{item.name}</Text>
              <Text style={{ color: colors.black }}>{item.email}</Text>
              <Text style={{ color: colors.black }}>{item.phone}</Text>
            </View>
          )}
          deleteItem={id => remove(id)}
          updateItem={() => undefined}
        />
      )}
    </SafeAreaView>
  );
};

export default DataScreen;
