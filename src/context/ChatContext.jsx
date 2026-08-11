import { createContext, useState } from "react";

export const ChatContext = createContext();

const ChatProvider = ({ children }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "John Doe",
      avatar: "https://i.pravatar.cc/150?img=1",
      time: "10:30 AM",
      unread: 2,
      online: true,
      lastSeen: null,
      isTyping: false,
      archived: false,
      lastMessage: "Hi mimmi",
      messages: [
        {
          id: 1,
          text: "Hello 👋",
          sender: "other",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hi John",
          sender: "me",
          time: "10:31 AM",
        },
      ],
    },
    {
      id: 2,
      name: "Alice",
      avatar: "https://i.pravatar.cc/150?img=2",
      time: "Yesterday",
      unread: 0,
      online: false,
      lastSeen: new Date("2026-08-10T18:30:00"),
      isTyping: false,
      archived: false,
      messages: [
        {
          id: 1,
          text: "Hello 👋",
          sender: "other",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hi John",
          sender: "me",
          time: "10:31 AM",
        },
      ],
    },
    {
      id: 3,
      name: "David",
      avatar: "https://i.pravatar.cc/150?img=3",
      time: "09:15 AM",
      unread: 5,
      online: true,
      lastSeen: null,
      isTyping: false,
      archived: true,
      messages: [
        {
          id: 1,
          text: "Hello 👋",
          sender: "other",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hi John",
          sender: "me",
          time: "10:31 AM",
        },
      ],
    },
    {
      id: 4,
      name: "Rakesh C K",
      avatar: "https://i.pravatar.cc/150?img=4",
      time: "09:15 AM",
      unread: 0,
      online: true,
      lastSeen: null,
      isTyping: false,
      archived: true,
      messages: [
        {
          id: 1,
          text: "Hello 👋",
          sender: "other",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hi John",
          sender: "me",
          time: "10:31 AM",
        },
      ],
    },
    {
      id: 5,
      name: "Ramesh C M",
      avatar: "https://i.pravatar.cc/150?img=5",
      time: "Yesterday",
      unread: 0,
      online: false,
      lastSeen: new Date("2026-08-11T15:45:00"),
      isTyping: false,
      archived: false,
      messages: [
        {
          id: 1,
          text: "Hello 👋",
          sender: "other",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hi John",
          sender: "me",
          time: "10:31 AM",
        },
      ],
    },
  ]);

  return (
    <ChatContext.Provider
      value={{
        selectedChat,
        setSelectedChat,
        chats,
        setChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;
