import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

type ChatState = {
  username: string;
  body: string;
};

type Messages = {
  messages: ChatState[];
};

const initialState: Messages = {
  messages: [],
};

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    setChatMessages: (state, action: PayloadAction<ChatState[]>) => {
      state.messages = action.payload;
    },
  },
});

export const { setChatMessages } = messagesSlice.actions;
export default messagesSlice.reducer;
