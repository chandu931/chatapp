import React, { useContext } from "react";
import ChatWindow from "../components/layout/ChatWindow";
import EmptyChat from "../components/chat/WelcomeScreen";
import { ChatContext } from "../context/ChatContext";
import "../styles/Home.css"

const Home = () => {

  const { selectedChat } = useContext(ChatContext);

  return (
    <>
      {selectedChat ? (
        <ChatWindow />
      ) : (
        <EmptyChat />
      )}
    </>
  );
};

export default Home;