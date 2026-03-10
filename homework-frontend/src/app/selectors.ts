import type { RootState } from "./store";

export const selectToken = (state: RootState) => state.user.token;
export const selectIsLogin = (state: RootState) => state.user.isAuth;
export const selectAuthNotification = (state: RootState) =>
  state.user.notification;
export const selectUserName = (state: RootState) => state.user.username;

export const selectMessage = (state: RootState) => state.messages.messages;

export const selectChatNotification = (state: RootState) =>
  state.chat.notification;
export const selectChatStatus = (state: RootState) => state.chat.status;
