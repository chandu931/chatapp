import React from "react";
import "../../styles/MessageList.css";
import { IoCheckmark, IoCheckmarkDone } from "react-icons/io5";

const Message = ({ message }) => {
  return (
  <div className={`message ${message.sender === "me" ? "sent" : "received"}`}>
    <div className="message-content">
      {message.type === "audio" ? (
        <audio
          controls
          src={message.audio}
          onCanPlay={() => console.log("✅ Audio can play")}
          onLoadedMetadata={() => console.log("✅ Metadata loaded")}
          onError={(e) => console.log("❌ Audio Error:", e)}
        />
      ) : message.type === "image" ? (
        <img src={message.image} alt="Shared" className="chat-image" />
      ) : message.type === "document" ? (
        <a href={message.fileUrl} download>
          📄 {message.fileName}
        </a>
      ) : (
        <p>{message.text}</p>
      )}

      {message.sender === "me" && (
        <div className="message-status">
  {message.status === "sent" && <IoCheckmark />}

  {message.status === "delivered" && <IoCheckmarkDone />}

  {message.status === "read" && (
    <IoCheckmarkDone className="read-tick" />
  )}
</div>
      )}
    </div>
  </div>
);
};

export default Message;
