import React, { useContext } from "react";

import ChatWindow from "../components/layout/ChatWindow";
import EmptyChat from "../components/chat/WelcomeScreen";

import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";

import "../styles/Home.css";

const Home = () => {
  const { selectedChat } = useContext(ChatContext);

  const {
    currentUser,
    userProfile,
    loading,
  } = useContext(AuthContext);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!currentUser) {
    return <h2>Please login</h2>;
  }

  console.log("UID:", currentUser?.uid);
console.log("Email:", currentUser?.email);

  return (
    <>
      {selectedChat ? <ChatWindow /> : <EmptyChat />}
    </>
  );
};

export default Home;