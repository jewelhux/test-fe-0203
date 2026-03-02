import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types";

type AuthState = {
  token: string | null;
  user: User | null;
  error: string | null;
};

const initialState: AuthState = {
  token: null,
  user: null,
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ token: string; user: User }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = null;
    },
    setAuthError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.error = null;
    }
  }
});

export const { setCredentials, setAuthError, logout } = authSlice.actions;
export default authSlice.reducer;
