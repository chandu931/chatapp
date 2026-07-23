import React, { useContext } from "react";
import "../../styles/Sidebar.css"
import { ChatContext } from "../../context/ChatContext";

const ChatItem = ({ chat }) => {

  const { setSelectedChat } = useContext(ChatContext);

  return (
    <div className="chat-item" onClick={()=>setSelectedChat(chat)}>

      <div className="chat-left">

        <div className="chat-avatar">
          <img
            src={chat.avatar}
            alt="Profile"
          />
        </div>

        <div className="chat-info">
          <h4>{chat.name}</h4>
          <p>{chat.lastMessage}</p>
        </div>

      </div>

      <div className="chat-right">

        <span className="chat-time">{chat.time}</span>

        {chat.unread > 0 && (
          <span className="unread-count">
            {chat.unread}
          </span>
        )}

      </div>

    </div>
  );
};

export default ChatItem;