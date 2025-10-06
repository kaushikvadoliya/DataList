import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type todoState = {
  todos: Todo[];
  error: null | string;
  loading: boolean;
};

const initialState: todoState = {
  todos: [],
  error: null,
  loading: false,
};

export const fetchTodos = createAsyncThunk('Todo/fetchTodos', async () => {
  const respone = await fetch('https://jsonplaceholder.typicode.com/todos');
  const data = await respone.json();
  if (respone.ok) {
    return data;
  } else {
    throw new Error(data.statusText);
  }
});

export const deleteTodos = createAsyncThunk(
  'Todo/deleteTodos',
  async (id: number) => {
    const respone = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
      { method: 'DELETE' },
    );
    if (respone.ok) {
      return id;
    } else {
      throw new Error('failed to delete');
    }
  },
);

export const updateTodos = createAsyncThunk(
  'Todo/updateTodos',
  async (obj: Todo) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${obj.id}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj),
      },
    );
    const data = await response.json();
    if (response.ok) {
      return data;
    } else {
      throw new Error('failed to delete');
    }
  },
);

export const addTodos = createAsyncThunk('Todo/addTodos', async (obj: Todo) => {
  const respone = await fetch(`https://jsonplaceholder.typicode.com/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obj),
  });
  const data = await respone.json();
  if (respone.ok) {
    return data;
  } else {
    throw new Error('failed to delete');
  }
});

const TodoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? 'Error is occures';
      })
      .addCase(deleteTodos.fulfilled, (state, action) => {
        state.todos = state.todos.filter(todo => todo.id !== action.payload);
      })
      .addCase(deleteTodos.rejected, (state, action) => {
        state.error = action.error?.message ?? 'Delete failed';
      })
      .addCase(addTodos.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })
      .addCase(addTodos.rejected, (state, action) => {
        state.error = action.error?.message ?? 'Delete failed';
      })
      .addCase(updateTodos.fulfilled, (state, action) => {
        state.todos = state.todos.map(todo =>
          todo.id === action.payload.id ? action.payload : todo,
        );
      });
  },
});

export default TodoSlice.reducer;
