import React from "react";
import Message from "./Message";
import "../../styles/MessageList.css";

const MessageList = () => {

  const messages = [
    {
      id: 1,
      text: "Hi 👋",
      sender: "other",
      time: "10:20 AM",
    },
    {
      id: 2,
      text: "Hello!",
      sender: "me",
      time: "10:21 AM",
    },
    {
      id: 3,
      text: "How are you?",
      sender: "other",
      time: "10:22 AM",
    },
    {
      id: 4,
      text: "I'm doing great 😊",
      sender: "me",
      time: "10:23 AM",
    },
  ];

  return (
    <section className="message-list">

      {messages.map((message) => (

        <Message
          key={message.id}
          message={message}
        />

      ))}

    </section>
  );
};

export default MessageList;