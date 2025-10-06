import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

type UserState = {
  token: string | null;
  loading: boolean;
  error: string | null;
};

const initialState: UserState = {
  token: null,
  loading: false,
  error: null,
};
export const fetchToken = createAsyncThunk(
  'token/fetchToken',
  async ({ email, password }: { email: string; password: string }) => {
    const respone = await fetch('https://reqres.in/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await respone.json();
    if (respone.ok) {
      console.log(data);
    } else {
      console.log('error is occured');
    }
  },
);

const AuthSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchToken.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchToken.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload;
      })
      .addCase(fetchToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? 'Error is occures';
      });
  },
});

export default AuthSlice.reducer;
