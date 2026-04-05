import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice";
import messagesReducer from "../features/messageSlices";
import chatReducer from "../features/chatSlices";

const store = configureStore({
  reducer: {
    user: userReducer,
    messages: messagesReducer,
    chat: chatReducer,
  },
});

export default store;
export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
