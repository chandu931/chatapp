import React, { useContext } from "react";
import "../../styles/Sidebar.css"
import { ChatContext } from "../../context/ChatContext";

//! chat --> fromChatList   chats -->context
const ChatItem = ({ chat }) => {

  const { chats, setChats, setSelectedChat } =useContext(ChatContext);

  const handleSelectChat = () => {

  const updatedChats = chats.map((item) => {

    if (item.id === chat.id) {
      return {
        ...item,
        unread: 0,
      };
    }

    return item;
  });

  setChats(updatedChats);

  const updatedSelectedChat = updatedChats.find(
    (item) => item.id === chat.id
  );

  setSelectedChat(updatedSelectedChat);
};

  return (
    <div className="chat-item" onClick={handleSelectChat}>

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