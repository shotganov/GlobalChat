type chatMessage = {
  username: string
  body: string
}

export const Message = ({ username, body }: chatMessage) => {
  return <p className="message">{body}</p>
}
