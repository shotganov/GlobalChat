import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

type UserState = {
  isAuth: boolean;
  token: string;
  username: string;
  notification: string | null;
};

const initialState: UserState = {
  isAuth: false,
  notification: null,
  username: "",
  token: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setIsAuth: (state, action: PayloadAction<boolean>) => {
      state.isAuth = action.payload;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setAuthNotification: (state, action: PayloadAction<string | null>) => {
      state.notification = action.payload;
    },
    setUserName: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
  },
});

export const { setIsAuth, setToken, setUserName, setAuthNotification } =
  userSlice.actions;

export default userSlice.reducer;
