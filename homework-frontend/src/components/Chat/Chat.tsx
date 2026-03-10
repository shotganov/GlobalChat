import { useState, useEffect } from "react"
import { Message } from "../Message/Message"
import { getMessages, sendMessage } from "../../app/thunks"
import {
  selectMessage,
  selectToken,
  selectChatNotification,
} from "../../app/selectors"
import { setChatNotification } from "../../features/chat/chatSlices"
import { Notification } from "../Notification/Notification"
import "./Chat.css"
import { useAppDispatch, useAppSelector } from "../../app/hooks"

export const Chat = () => {
  const dispatch = useAppDispatch()
  const [value, setValue] = useState("")
  const messages = useAppSelector(selectMessage)
  const token = useAppSelector(selectToken)
  const notification = useAppSelector(selectChatNotification)

  useEffect(() => {
    if (!notification) return

    const notify = setTimeout(() => {
      dispatch(setChatNotification(null))
    }, 3000)

    return () => clearTimeout(notify)
  }, [notification, dispatch])

  useEffect(() => {
    if (!token) return

    const getMsgs = setInterval(() => {
      dispatch(getMessages({ token }))
    }, 500)

    return () => clearInterval(getMsgs)
  })

  function sendMsg() {
    if (value.trim() !== "") {
      dispatch(sendMessage({ token, value }))
      return
    } else {
      dispatch(setChatNotification("Поля не должны быть пустыми!"))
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
                />
              )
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
  )
}
