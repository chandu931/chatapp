import React, { useContext } from "react";
import "../../styles/ChatHeader.css";

import { FaUserCircle } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { BsThreeDotsVertical } from "react-icons/bs";
import { ChatContext } from "../../context/ChatContext";

const formatLastSeen = (lastSeen) => {
  if (!lastSeen) return "";

  const date = new Date(lastSeen);
  const now = new Date();
  const time = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isToday) return `last seen today at ${time}`;
  if (isYesterday) return `last seen yesterday at ${time}`;
  return `last seen on ${date.toLocaleDateString()} at ${time}`;
};

const ChatHeader = () => {
  const { selectedChat, chats } = useContext(ChatContext);
  const activeChat =
    chats.find((chat) => chat.id === selectedChat?.id) ?? selectedChat;

  const statusText = activeChat?.isTyping
    ? "typing..."
    : activeChat?.online
      ? "online"
      : formatLastSeen(activeChat?.lastSeen);

  return (
    <header className="chat-header">
      {/* Left Section */}

      <div className="chat-header-left">
        <div className="chat-profile">
          {/* <FaUserCircle className="chat-avatar" /> */}
          <img
            src={activeChat?.avatar}
            alt="avatar"
            className="chat-avatar"
          />
        </div>

        <div className="chat-user-info">
          <h3>{activeChat ? activeChat.name : "Select Chat"}</h3>

          <p>{statusText}</p>
        </div>
      </div>

      {/* Right Section */}

      <div className="chat-header-right">
        <IoSearchOutline className="chat-icon" />

        <IoCallOutline className="chat-icon" />

        <HiOutlineVideoCamera className="chat-icon" />

        <BsThreeDotsVertical className="chat-icon" />
      </div>
    </header>
  );
};

export default ChatHeader;
