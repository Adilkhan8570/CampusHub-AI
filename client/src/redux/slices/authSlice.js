import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    accessToken: null,
    isAuthenticated: false
  },
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
    },
    setUser: (state, action) => {
  state.user = action.payload;
},
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
    }
  }
});
export const {
  setCredentials,
  setUser,
  setAccessToken,
  logout
} = authSlice.actions;
export default authSlice.reducer;
