import React, { useContext, useEffect, useRef, useState } from "react";
import "../../styles/MessageInput.css";

import { BsEmojiSmile } from "react-icons/bs";
import { IoAttach } from "react-icons/io5";
import { IoSend } from "react-icons/io5";
import { ChatContext } from "../../context/ChatContext";
import EmojiPicker from "emoji-picker-react";

const MessageInput = ({ isTyping, setIsTyping }) => {
  const [text, setText] = useState(""); //!current input message
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false); // Controls whether the attachment menu is visible

  const emojiPickerRef = useRef(null); // Reference to the emoji picker container
  const emojiButtonRef = useRef(null); // Reference to the emoji button (😊)
  const fileInputRef = useRef(null); // Reference to hidden file input "image"
  const documentInputRef = useRef(null);//Reference to hidden file input "document"

  const attachmentMenuRef = useRef(null); // Reference to attachment popup
  const attachmentButtonRef = useRef(null); // Reference to attachment button
  

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Emoji Picker
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        if (!event.target.closest(".emoji-btn")) {
          setShowEmojiPicker(false);
        }
      }

      // Attachment Menu
      if (
        attachmentMenuRef.current &&
        !attachmentMenuRef.current.contains(event.target)
      ) {
        if (!event.target.closest(".attachment-btn")) {
          setShowAttachmentMenu(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isTyping) return;

    const timer = setTimeout(() => {
      setIsTyping(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);

  const { chats, setChats, selectedChat, setSelectedChat } =
    useContext(ChatContext);

  // !Open file explorer when Photo is clicked
  const handlePhotoClick = () => {
    setShowAttachmentMenu(false); // Hide attachment menu
    fileInputRef.current.click(); // Open file explorer
  };

  // !Open file explorer when document is clicked
  const handleDocumentClick = () => {
  setShowAttachmentMenu(false);// Close attachment popup
  documentInputRef.current.click();// Open file explorer

};

  //!toggle emoji
  const toggleEmojiPicker = () => {
    setShowEmojiPicker((prev) => !prev);
  };

  const handleEmojiClick = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
  };

  // !Open/Close attachment menu
  const toggleAttachmentMenu = () => {
    setShowAttachmentMenu((prev) => !prev);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    // If user didn't select anything
    if (!file) return;

    const newMessage = {
      id: Date.now(),
      type: "image",
      image: URL.createObjectURL(file),
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Update chats
    const updatedChats = chats.map((chat) => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,

          messages: [...chat.messages, newMessage],

          lastMessage: "📷 Photo",

          time: newMessage.time,
        };
      }

      return chat;
    });

    // Move active chat to top
    const activeChat = updatedChats.find((chat) => chat.id === selectedChat.id);

    const remainingChats = updatedChats.filter(
      (chat) => chat.id !== selectedChat.id,
    );

    const reorderedChats = [activeChat, ...remainingChats];

    setChats(reorderedChats);

    setSelectedChat(reorderedChats[0]);

    // Reset input so selecting the same image again works
    e.target.value = "";
  };


  const handleDocumentUpload = (e) => {

  const file = e.target.files[0];

  if (!file) return;

  const newMessage = {
    id: Date.now(),

    type: "document",

    fileName: file.name,

    fileSize: `${(file.size / 1024).toFixed(1)} KB`,

    fileUrl: URL.createObjectURL(file),

    sender: "me",

    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  const updatedChats = chats.map((chat) => {

    if (chat.id === selectedChat.id) {

      return {

        ...chat,

        messages: [...chat.messages, newMessage],

        lastMessage: "📄 Document",

        time: newMessage.time,

      };

    }

    return chat;

  });

  const activeChat = updatedChats.find(
    (chat) => chat.id === selectedChat.id
  );

  const remainingChats = updatedChats.filter(
    (chat) => chat.id !== selectedChat.id
  );

  const reorderedChats = [activeChat, ...remainingChats];

  setChats(reorderedChats);

  setSelectedChat(reorderedChats[0]);

  e.target.value = "";
};



  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!selectedChat) return;

    // Prevent sending empty messages
    if (text.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      text: text.trim(),
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Create updated chats array
    const updatedChats = chats.map((chat) => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: newMessage.text,
          time: newMessage.time,
        };
      }

      return chat;
    });

    // Find the active chat
    const activeChat = updatedChats.find((chat) => chat.id === selectedChat.id);

    // Remove the active chat from its old position
    const remainingChats = updatedChats.filter(
      (chat) => chat.id !== selectedChat.id,
    );

    // Place the active chat at the top
    const reorderedChats = [activeChat, ...remainingChats];

    // Update chats state
    setChats(reorderedChats);

    // Update selected chat
    setSelectedChat(reorderedChats[0]);

    // Clear input
    setText("");
    setIsTyping(false);
  };

  return (
    <form className="message-input">
      <button
        ref={emojiButtonRef}
        type="button"
        className="input-icon"
        onClick={toggleEmojiPicker}
      >
        <BsEmojiSmile />
      </button>

      <button
        ref={attachmentButtonRef}
        type="button"
        className="input-icon attachment-btn"
        onClick={toggleAttachmentMenu}
      >
        <IoAttach />
      </button>
      {showAttachmentMenu && (
        <div className="attachment-menu" ref={attachmentMenuRef}>
          <button type="button" onClick={handlePhotoClick}>
            📷 Photo
          </button>
          <button type="button" >🎥 Video</button>
          <button type="button" onClick={handleDocumentClick}>📄 Document</button>
          <button type="button">🎵 Audio</button>
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleImageUpload}
      />

      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx"
        ref={documentInputRef}
        style={{ display: "none" }}
        onChange={handleDocumentUpload}
      />

      {showEmojiPicker && (
        <div className="emoji-picker" ref={emojiPickerRef}>
          <EmojiPicker
            onEmojiClick={handleEmojiClick}
            width={300}
            height={350}
          />
        </div>
      )}
      <input
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setIsTyping(true);
        }}
        placeholder="Type a message"
      />

      <button type="submit" className="send-btn" onClick={handleSendMessage}>
        <IoSend />
      </button>
    </form>
  );
};

export default MessageInput;
