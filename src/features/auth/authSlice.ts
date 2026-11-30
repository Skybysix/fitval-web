
import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../app/types";

type AuthState = {
  token: string | null;
  user: User | null;
};

const initialState: AuthState = {
  token: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn: (state, action) => ({
      ...state,
      token: action.payload.token,
      user: action.payload.user,
    }),
    loggedOut: (state) => ({
      ...state,
      token: null,
      user: null,
    }),
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;

export default authSlice.reducer;
