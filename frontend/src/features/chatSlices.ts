import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

type ChatStatus = "idle" | "loading" | "succeeded" | "failed";

type ChatState = {
  status: ChatStatus;
  notification: string | null;
};

const initialState: ChatState = {
  status: "idle",
  notification: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setChatState: (state, action: PayloadAction<ChatStatus>) => {
      state.status = action.payload;
    },
    setChatNotification: (state, action: PayloadAction<string | null>) => {
      state.notification = action.payload;
    },
  },
});

export const { setChatState, setChatNotification } = chatSlice.actions;

export default chatSlice.reducer;
