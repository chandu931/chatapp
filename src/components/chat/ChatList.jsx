import React from "react";
import ChatItem from "./ChatItem";
import "../../styles/ChatList.css"

const ChatList = ({ searchTerm }) => {
  const chats = [
    {
      id: 1,
      name: "John Doe",
      avatar: "https://i.pravatar.cc/150?img=1",
      lastMessage: "Hey, how are you?",
      time: "10:30 AM",
      unread: 2,
      online: true,
      archived: false,
    },
    {
      id: 2,
      name: "Alice",
      avatar: "https://i.pravatar.cc/150?img=2",
      lastMessage: "See you tomorrow.",
      time: "Yesterday",
      unread: 0,
      online: false,
      archived: false,
    },
    {
      id: 3,
      name: "David",
      avatar: "https://i.pravatar.cc/150?img=3",
      lastMessage: "Rakesh will also join!",
      time: "09:15 AM",
      unread: 5,
      online: true,
      archived: true,
    },
    {
      id: 4,
      name: "Rakesh C K",
      avatar: "https://i.pravatar.cc/150?img=4",
      lastMessage: "Heyy I met John Doe",
      time: "09:15 AM",
      unread: 0,
      online: true,
      archived: true,
    },
    {
      id: 5,
      name: "Ramesh C M",
      avatar: "https://i.pravatar.cc/150?img=5",
      lastMessage: "See you tomorrow.",
      time: "Yesterday",
      unread: 0,
      online: false,
      archived: false,
    },
  ];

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
      chat.lastMessage.toLowerCase().includes(search)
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
