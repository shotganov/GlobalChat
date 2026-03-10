import { createAsyncThunk } from "@reduxjs/toolkit"
import {
  setIsAuth,
  setToken,
  setAuthNotification,
} from "../features/user/userSlice"
import { request } from "./request"
import { setChatNotification } from "../features/chat/chatSlices"
import { setMessages } from "../features/messages/messageSlices"

type User = {
  login: string
  password: string
}

export const register = createAsyncThunk(
  "user/register",
  async ({ login, password }: User, { dispatch }) => {
    try {
      await request("/register", {
        method: "POST",
        body: JSON.stringify({
          username: login,
          password: password,
        }),
      })
      dispatch(setAuthNotification("Registration success"))
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setAuthNotification(error.message))
      } else {
        dispatch(setAuthNotification("Registration failed"))
      }
    }
  },
)

export const auth = createAsyncThunk(
  "user/login",
  async ({ login, password }: User, { dispatch }) => {
    try {
      const result = await request("/login", {
        method: "POST",
        body: JSON.stringify({
          username: login,
          password: password,
        }),
      })

      dispatch(setToken(result.token))
      dispatch(setIsAuth(true))
      dispatch(setAuthNotification("Login success"))
    } catch (error) {
      dispatch(setIsAuth(false))
      dispatch(setToken(""))

      if (error instanceof Error) {
        dispatch(setAuthNotification(error.message))
      } else {
        dispatch(setAuthNotification("Login failed"))
      }
    }
  },
)

type SendMessage = {
  token: string
  value: string
}

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ token, value }: SendMessage, { dispatch }) => {
    try {
      console.log(value)
      await request("/chats", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          body: value,
        }),
      })
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setChatNotification(error.message))
      } else {
        dispatch(setChatNotification("Ошибка при отправке сообщения"))
      }
    }
  },
)

type Token = {
  token: string
}

export const getMessages = createAsyncThunk(
  "chat/getMessages",
  async ({ token }: Token, { dispatch }) => {
    try {
      const result = await request("/chats", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      console.log(result)
      dispatch(setMessages(result))
    } catch (error) {
      console.error(error)
    }
  },
)
