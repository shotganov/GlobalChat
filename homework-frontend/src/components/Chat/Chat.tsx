import { useState, useEffect } from "react";
import { Message } from "../Message/Message";
import { fetchMessages, sendChatMessage } from "../../app/thunks";
import {
  selectMessage,
  selectToken,
  selectChatNotification,
  selectUserName,
  selectChatStatus,
} from "../../app/selectors";
import { setChatNotification } from "../../features/chatSlices";
import { Notification } from "../Notification/Notification";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setToken, setUserName } from "../../features/userSlice";
import "./Chat.css";

export const Chat = () => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const messages = useAppSelector(selectMessage);
  const token = useAppSelector(selectToken);
  const notification = useAppSelector(selectChatNotification);
  const username = useAppSelector(selectUserName);
  const chatStatus = useAppSelector(selectChatStatus);

  useEffect(() => {
    if (!notification) return;

    const notify = setTimeout(() => {
      dispatch(setChatNotification(null));
    }, 3000);

    return () => clearTimeout(notify);
  }, [notification, dispatch]);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUsername = localStorage.getItem("username");

    if (savedToken) {
      dispatch(setToken(savedToken));
    }

    if (savedUsername) {
      dispatch(setUserName(savedUsername));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!token) return;

    dispatch(fetchMessages({ token }));

    const getMsgs = setInterval(() => {
      dispatch(fetchMessages({ token }));
    }, 1000);

    return () => clearInterval(getMsgs);
  }, [token, dispatch]);

  function sendMsg() {
    if (value.trim() !== "") {
      dispatch(sendChatMessage({ token, value }));
      setValue("");
      return;
    } else {
      dispatch(setChatNotification("Поля не должны быть пустыми!"));
    }
  }

  return (
    <div className="chatPage">
      <div className="chatContainer">
        <header className="chatHeader">
          <h1 className="chatTitle">Глобальный чат</h1>
        </header>

        <div className="chatMessages">
          {messages &&
            messages.map((message, ind) => {
              return (
                <Message
                  key={ind}
                  username={message.username}
                  body={message.body}
                  isOwn={message.username === username}
                />
              );
            })}
        </div>

        <div className="chatInputArea">
          <input
            value={value}
            onChange={e => setValue(e.target.value)}
            className="chatInput"
            type="text"
            placeholder="Написать сообщение..."
          />
          <button className="sendBtn" onClick={sendMsg}>
            ✉
          </button>
        </div>
      </div>
      {notification !== null && <Notification value={notification} />}
    </div>
  );
};
