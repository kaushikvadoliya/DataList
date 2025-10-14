/* eslint-disable @typescript-eslint/no-shadow */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyleThemed } from '../../styles/themes';
import themeStyle from './style';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store/store';
import {
  addTodos,
  deleteTodos,
  fetchTodos,
  Todo,
  updateTodos,
} from '../../redux/slice/TodoSlice';
import DataList from '../../components/DataList';
import { View } from 'react-native';
import { Switch } from 'react-native';
import {
  useTheme,
  useThemeDispatch,
} from '@pavelgric/react-native-theme-provider';
import Skeleton from '../../components/Skeleton';

const HomeScreen = () => {
  const [task, setTask] = useState('');
  const id = useRef<number>(200);
  const styles = useStyleThemed(themeStyle);
  const dispatch = useDispatch<AppDispatch>();
  const { selectedTheme } = useTheme();
  const { setTheme } = useThemeDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 5000);
  }, []);

  const todos: Todo[] = useSelector<RootState, Todo[]>(
    state => state.Todo.todos,
  );

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const updateHandler = (obj: Todo) => {
    const newObj: Todo = {
      id: obj.id,
      title: 'Title is updated...',
      userId: obj.userId,
      completed: obj.completed,
    };
    dispatch(updateTodos(newObj));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerText}>Todos</Text>
      <Switch
        ios_backgroundColor={'white'}
        trackColor={{ true: 'dimgrey' }}
        thumbColor={selectedTheme === 'light' ? 'white' : 'black'}
        onValueChange={() => {
          const nextTheme = selectedTheme === 'dark' ? 'light' : 'dark';
          setTheme(nextTheme);
        }}
        value={selectedTheme === 'dark'}
      />
      <View style={styles.inputContainer}>
        <TextInput
          value={task}
          placeholder="Enter the title"
          style={styles.textInput}
          placeholderTextColor={'white'}
          onChangeText={setTask}
        />
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => {
            id.current = id.current + 1;
            dispatch(
              addTodos({
                id: id.current,
                userId: 10,
                title: task,
                completed: false,
              }),
            );
            setTask('');
          }}
        >
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      {loading ? (
        <Skeleton />
      ) : (
        <DataList<Todo>
          data={todos}
          renderListItem={({ item, index }) => (
            <View key={index}>
              <View>
                <View style={styles.firstContainer}>
                  <Text style={styles.text}>({item.id})</Text>
                  <Text style={[styles.text, { width: '75%', marginLeft: 10 }]}>
                    {item.title}
                  </Text>
                </View>
                <View style={styles.secondContainer}>
                  {item.completed ? (
                    <Text style={styles.text}>Completed : yes</Text>
                  ) : (
                    <Text style={styles.text}>compeleted : No</Text>
                  )}
                </View>
              </View>
            </View>
          )}
          deleteItem={id => dispatch(deleteTodos(id))}
          updateItem={item => updateHandler(item)}
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
