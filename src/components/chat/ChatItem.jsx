import React, { useContext } from "react";
import "../../styles/Sidebar.css";
import { ChatContext } from "../../context/ChatContext";

// chat → from ChatList
// chats → from ChatContext
const ChatItem = ({ chat }) => {

  const {
    chats,
    setChats,
    setSelectedChat
  } = useContext(ChatContext);


  const handleSelectChat = () => {

    // Mark selected chat as read
    const updatedChats = chats.map((item) => {

      if (item.id === chat.id) {
        return {
          ...item,
          unread: 0,
        };
      }

      return item;
    });


    // Update chats
    setChats(updatedChats);


    // Get updated selected chat
    const updatedSelectedChat = updatedChats.find(
      (item) => item.id === chat.id
    );


    // Set selected chat
    setSelectedChat(updatedSelectedChat);
  };


  return (
    <div
      className="chat-item"
      onClick={handleSelectChat}
    >

      {/* =========================
          LEFT SECTION
      ========================= */}
      <div className="chat-left">

        <div className="chat-avatar">

          <img
            src={chat.avatar}
            alt="Profile"
          />

          {/* ONLINE DOT */}
          {chat.online && (
            <span className="online-dot"></span>
          )}

        </div>


        <div className="chat-info">

          <h4>{chat.name}</h4>

          <p>{chat.lastMessage}</p>

        </div>

      </div>


      {/* =========================
          RIGHT SECTION
      ========================= */}
      <div className="chat-right">

        <span className="chat-time">
          {chat.time}
        </span>


        {/* UNREAD COUNT */}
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