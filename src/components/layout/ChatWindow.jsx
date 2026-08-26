import React, { useContext, useState } from "react";
import ChatHeader from "../chat/ChatHeader";
import MessageList from "../chat/MessageList";
import MessageInput from "../chat/MessageInput";
import { ChatContext } from "../../context/ChatContext";

const ChatWindow = () => {
  const [isTyping, setIsTyping] = useState(false);

  const { selectedChat } = useContext(ChatContext);

  return (
    <section className="chat-window">
      <ChatHeader />

      <MessageList
        messages={selectedChat?.messages || []}
        isTyping={isTyping}
        setIsTyping={setIsTyping}
      />

       <MessageInput
        isTyping={isTyping}
        setIsTyping={setIsTyping}
      />
    </section>
  );
};

export default ChatWindow;
