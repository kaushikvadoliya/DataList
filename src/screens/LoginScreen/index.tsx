import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyleThemed } from '../../styles/themes';
import themeStyle from './style';
import { useDispatch } from 'react-redux';
import { fetchToken } from '../../redux/slice/AuthSlice';
import { AppDispatch } from '../../redux/store/store';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const styles = useStyleThemed(themeStyle);
  const dispatch = useDispatch<AppDispatch>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();

  const login = () => {
    dispatch(fetchToken({ email, password }));
    navigation.navigate('HomeStack', { screen: 'HomeScreen' });
  };
  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text style={styles.loginText}>Login</Text>
      <View style={styles.inputContainer}>
        <TextInput
          value={email}
          placeholder="Enter the email"
          style={styles.textInput}
          placeholderTextColor={'grey'}
          onChangeText={setEmail}
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter the password"
          style={styles.textInput}
          placeholderTextColor={'grey'}
        />
      </View>
      <TouchableOpacity style={styles.buttonContainer} onPress={login}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default LoginScreen;
