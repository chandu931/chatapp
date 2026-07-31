import React, { useContext } from "react";
import ChatItem from "./ChatItem";
import "../../styles/ChatList.css"
import { ChatContext } from "../../context/ChatContext";

const ChatList = ({ searchTerm }) => {
  
  const { chats } = useContext(ChatContext);

const search = searchTerm.trim().toLowerCase();

let filteredChats = chats;

if (search !== "") {

  // 1. Search by chat/contact/group name
  const nameResults = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search)
  );

  if (nameResults.length > 0) {

    // If name matches exist, show only them
    filteredChats = nameResults;

  } else {

    // 2. Otherwise search in last message
    filteredChats = chats.filter((chat) =>
      (chat.messages[chat.messages.length - 1]?.text || "")
  .toLowerCase()
  .includes(search)
    );

  }
}

  return (
    <section className="chat-list">
      {filteredChats.length > 0 ? (
        filteredChats.map((chat) => <ChatItem key={chat.id} chat={chat} />)
      ) : (
        <p className="no-chat-found">No chats found</p>
      )}
    </section>
  );
};

export default ChatList;
