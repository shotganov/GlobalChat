import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  setIsAuth,
  setToken,
  setAuthNotification,
  setUserName,
} from "../features/userSlice";
import { request } from "./request";
import { setChatNotification, setChatState } from "../features/chatSlices";
import { setChatMessages } from "../features/messageSlices";

type User = {
  login: string;
  password: string;
};

type SendMessage = {
  token: string;
  value: string;
};

type Token = {
  token: string;
};

export const registerUser = createAsyncThunk(
  "user/register",
  async ({ login, password }: User, { dispatch, rejectWithValue }) => {
    try {
      await request("/register", {
        method: "POST",
        body: JSON.stringify({
          username: login,
          password: password,
        }),
      });
      dispatch(setAuthNotification("Registration success"));
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setAuthNotification(error.message));
        return rejectWithValue(error.message);
      }

      dispatch(setAuthNotification("Registration failed"));
      return rejectWithValue("Registration failed");
    }
  },
);

export const loginUser = createAsyncThunk(
  "user/login",
  async ({ login, password }: User, { dispatch, rejectWithValue }) => {
    try {
      const result = await request("/login", {
        method: "POST",
        body: JSON.stringify({
          username: login,
          password: password,
        }),
      });

      dispatch(setToken(result.token));
      dispatch(setIsAuth(true));
      dispatch(setUserName(login));
      dispatch(setAuthNotification("Login success"));

      if (result.token) localStorage.setItem("token", result.token);
      localStorage.setItem("username", login);
    } catch (error) {
      dispatch(setIsAuth(false));
      dispatch(setToken(""));

      if (error instanceof Error) {
        dispatch(setAuthNotification(error.message));
        return rejectWithValue(error.message);
      }

      dispatch(setAuthNotification("Login failed"));
      return rejectWithValue("Login failed");
    }
  },
);

export const sendChatMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ token, value }: SendMessage, { dispatch, rejectWithValue }) => {
    try {
      await request("/chats", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          body: value,
        }),
      });
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setChatNotification(error.message));
        return rejectWithValue(error.message);
      }

      dispatch(setChatNotification("Ошибка при отправке сообщения"));
      return rejectWithValue("Ошибка при отправке сообщения");
    }
  },
);

export const fetchMessages = createAsyncThunk(
  "chat/getMessages",
  async ({ token }: Token, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setChatState("loading"));
      const result = await request("/chats", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      dispatch(setChatMessages(result));
      dispatch(setChatState("succeeded"));
    } catch (error) {
      dispatch(setChatState("failed"));
      if (error instanceof Error) {
        dispatch(setChatNotification(error.message));
        return rejectWithValue(error.message);
      }

      dispatch(setChatNotification("Ошибка загрузки чата"));
      return rejectWithValue("Ошибка загрузки чата");
    }
  },
);
