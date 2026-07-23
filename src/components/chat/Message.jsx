import React from "react";
import "../../styles/MessageList.css";

const Message = ({ message }) => {
  return (
    <div
      className={`message ${
        message.sender === "me"
          ? "sent"
          : "received"
      }`}
    >
      <p>{message.text}</p>

      <span>{message.time}</span>
    </div>
  );
};

export default Message;