import React from "react";
import "../../styles/MessageList.css";

const Message = ({ message }) => {
  return (
    <div className={`message ${message.sender === "me" ? "sent" : "received"}`}>
      {message.type === "image" ? (
        <img src={message.image} alt="Shared" className="chat-image" />
      ) : message.type === "document" ? (
        <div className="document-message">
          <h4>📄 {message.fileName}</h4>

          <p>{message.fileSize}</p>
        </div>
      ) : (
        <p>{message.text}</p>
      )}
    </div>
  );
};

export default Message;
