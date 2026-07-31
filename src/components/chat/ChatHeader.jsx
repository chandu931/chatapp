import React, { useContext } from "react";
import "../../styles/ChatHeader.css";

import { FaUserCircle } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { BsThreeDotsVertical } from "react-icons/bs";
import { ChatContext } from "../../context/ChatContext";

const ChatHeader = ({ isTyping }) => {
  const { selectedChat } = useContext(ChatContext);
  console.log(selectedChat, "slectedchat");

  return (
    <header className="chat-header">
      {/* Left Section */}

      <div className="chat-header-left">
        <div className="chat-profile">
          {/* <FaUserCircle className="chat-avatar" /> */}
          <img
            src={selectedChat?.avatar}
            alt="avatar"
            className="chat-avatar"
          />
        </div>

        <div className="chat-user-info">
          <h3>{selectedChat ? selectedChat.name : "Select Chat"}</h3>

          <p>
            {isTyping
              ? "typing..."
              : selectedChat?.online
                ? "online"
                : "offline"}
          </p>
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
