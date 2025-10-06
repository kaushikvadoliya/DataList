import { configureStore } from '@reduxjs/toolkit';
import AuthReducer from '../slice/AuthSlice';
import TodosReducer from '../slice/TodoSlice';

const store = configureStore({
  reducer: { Auth: AuthReducer, Todo: TodosReducer },
});
export default store;

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
