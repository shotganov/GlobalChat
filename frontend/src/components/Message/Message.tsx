type ChatMessage = {
  username: string;
  body: string;
  isOwn: boolean;
};

export const Message = ({ username, body, isOwn }: ChatMessage) => {
  return (
    <div className={`messageRow ${isOwn ? "own" : ""}`}>
      <div className={`messageBubble ${isOwn ? "own" : ""}`}>
        <span className="messageUser">{username}</span>
        <p className="messageText">{body}</p>
      </div>
    </div>
  );
};
