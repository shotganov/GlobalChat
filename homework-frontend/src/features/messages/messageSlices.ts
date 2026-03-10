import { createSlice } from "@reduxjs/toolkit"

type Message = {
  username: string
  body: string
}

type Messages = {
  messages: Message[]
}

const initialState: Messages = {
  messages: [],
}

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload
    },
  },
})

export const { setMessages } = messagesSlice.actions
export default messagesSlice.reducer
