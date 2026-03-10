import { configureStore } from "@reduxjs/toolkit"
import userReducer from "../features/user/userSlice"
import messagesReducer from "../features/messages/messageSlices"
import chatReducer from "../features/chat/chatSlices"

const store = configureStore({
  reducer: {
    user: userReducer,
    messages: messagesReducer,
    chat: chatReducer,
  },
})

export default store
export type AppStore = typeof store
export type RootState = ReturnType<AppStore["getState"]>
export type AppDispatch = AppStore["dispatch"]
