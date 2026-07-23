import React from "react";
import "../../styles/MessageInput.css";

import { BsEmojiSmile } from "react-icons/bs";
import { IoAttach } from "react-icons/io5";
import { IoSend } from "react-icons/io5";

const MessageInput = () => {
  return (
    <form className="message-input">

      <button type="button" className="input-icon">
        <BsEmojiSmile />
      </button>

      <button type="button" className="input-icon">
        <IoAttach />
      </button>

      <input
        type="text"
        placeholder="Type a message"
      />

      <button type="submit" className="send-btn">
        <IoSend />
      </button>

    </form>
  );
};

export default MessageInput;