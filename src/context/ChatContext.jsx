import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import db from "../firebase/firestore";
import { AuthContext } from "./AuthContext";

export const ChatContext = createContext();

const ChatProvider = ({ children }) => {
  const { currentUser, loading: authLoading } =
    useContext(AuthContext);

  const [selectedChat, setSelectedChat] = useState(null);

  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);

  /*
  ============================================================
  LISTEN TO CURRENT USER'S CHATS
  ============================================================
  */

  useEffect(() => {
    // Authentication still loading
    if (authLoading) {
      return;
    }

    // No logged-in user
    if (!currentUser) {
      setChats([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    /*
      We only fetch chats where the current user's
      UID exists inside the participants array.
    */

    const chatsRef = collection(db, "chats");

    const q = query(
      chatsRef,
      where("participants", "array-contains", currentUser.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const chatList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        /*
          Sort newest conversation first.

          We do this in JavaScript for now so we don't
          need a Firestore composite index.
        */

        chatList.sort((a, b) => {
          const aTime = a.lastMessageAt?.toMillis?.() || 0;
          const bTime = b.lastMessageAt?.toMillis?.() || 0;

          return bTime - aTime;
        });

        setChats(chatList);
        setLoading(false);
      },

      (error) => {
        console.error(
          "Error loading chats:",
          error
        );

        setChats([]);
        setLoading(false);
      }
    );

    /*
      Cleanup Firestore listener when:
      - user logs out
      - component unmounts
      - user changes
    */

    return () => {
      unsubscribe();
    };
  }, [currentUser, authLoading]);

  return (
    <ChatContext.Provider
      value={{
        selectedChat,
        setSelectedChat,

        chats,

        loading,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;