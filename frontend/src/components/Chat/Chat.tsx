import { useState, useEffect } from "react";
import { Message } from "../Message/Message";
import { fetchMessages, sendChatMessage } from "../../app/thunks";
import { VirtualScroll } from "../VirtualScroll/VirtualScroll";
import {
  selectMessage,
  selectToken,
  selectChatNotification,
  selectUserName,
} from "../../app/selectors";
import { setChatNotification } from "../../features/chatSlices";
import { Notification } from "../Notification/Notification";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setIsAuth, setToken, setUserName } from "../../features/userSlice";
import { useNavigate } from "react-router";
import "./Chat.css";

export const Chat = () => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const messages = useAppSelector(selectMessage);
  const token = useAppSelector(selectToken);
  const notification = useAppSelector(selectChatNotification);
  const username = useAppSelector(selectUserName);
  const navigate = useNavigate();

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

    if (savedToken && savedUsername) {
      dispatch(setToken(savedToken));
      dispatch(setUserName(savedUsername));
      dispatch(setIsAuth(true));
    } else {
      navigate("/");
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    if (!token) return;

    dispatch(fetchMessages({ token }));

    const getMsgs = setInterval(() => {
      dispatch(fetchMessages({ token }));
    }, 1000);

    return () => clearInterval(getMsgs);
  }, [token, dispatch]);

  function sendMsg() {
    if (!value.trim()) {
      dispatch(setChatNotification("Поля не должны быть пустыми!"));
      return;
    }

    dispatch(sendChatMessage({ token, value }));
    setValue("");
  }

  return (
    <div className="chatPage">
      <div className="chatContainer">
        <header className="chatHeader">
          <h1 className="chatTitle">Глобальный чат</h1>
        </header>

        <VirtualScroll
          className="chatMessages"
          items={messages}
          followOutput
          estimateItemHeight={72}
          itemGap={12}
          contentPadding={16}
          renderItem={message => (
            <Message
              username={message.username}
              body={message.body}
              isOwn={message.username === username}
            />
          )}
        />

        <div className="chatInputArea">
          <input
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") sendMsg();
            }}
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
