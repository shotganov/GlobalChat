import { createSlice } from "@reduxjs/toolkit"

type Chat = {
  status: "idle" | "loading" | "succeeded" | "failed"
  notification: string | null
}

const initialState: Chat = {
  status: "idle",
  notification: null,
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setState: (state, action) => {
      state.status = action.payload
    },
    setChatNotification: (state, action) => {
      state.notification = action.payload
    },
  },
})

export const { setState, setChatNotification } = chatSlice.actions

export default chatSlice.reducer
