import React, { useContext, useEffect, useRef, useState } from "react";
import "../../styles/MessageInput.css";

import { BsEmojiSmile } from "react-icons/bs";
import { IoAttach } from "react-icons/io5";
import { IoSend } from "react-icons/io5";
import { ChatContext } from "../../context/ChatContext";
import EmojiPicker from "emoji-picker-react";
import { FaMicrophone } from "react-icons/fa";

const MessageInput = ({ isTyping, setIsTyping }) => {
  const { chats, setChats, selectedChat, setSelectedChat } =
    useContext(ChatContext);

    const [text, setText] = useState(""); //!current input message

  const [isRecording, setIsRecording] = useState(false); // Indicates whether recording is in progress

  const [audioChunks, setAudioChunks] = useState([]); // Stores recorded audio chunks
  const [recordingTime, setRecordingTime] = useState(0);

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false); // Controls whether the attachment menu is visible

  // Audio preview URL
  const [recordedAudio, setRecordedAudio] = useState(null);

  // Show preview after recording stops
  const [showAudioPreview, setShowAudioPreview] = useState(false);

  // Play / Pause
  const [isPlaying, setIsPlaying] = useState(false);

  // Hidden audio element reference
  const audioRef = useRef(null);

  const emojiPickerRef = useRef(null); // Reference to the emoji picker container
  const emojiButtonRef = useRef(null); // Reference to the emoji button (😊)
  const fileInputRef = useRef(null); // Reference to hidden file input "image"

  const mediaRecorderRef = useRef(null); // Stores MediaRecorder instance
  const streamRef = useRef(null); // Stores microphone stream
  const documentInputRef = useRef(null); //Reference to hidden file input "document"

  const attachmentMenuRef = useRef(null); // Reference to attachment popup
  const attachmentButtonRef = useRef(null); // Reference to attachment button
  const isFirstRender = useRef(true);
  const changingChatRef = useRef(false);

    // ====================================
// RESET AUDIO WHEN CHAT CHANGES
// ====================================

    const previousChatId = useRef(null);


useEffect(() => {

  if (!selectedChat) return;

  // Check whether user changed to another chat
  if (
    previousChatId.current !== null &&
    previousChatId.current !== selectedChat.id
  ) {

    // Tell onstop that this is NOT a normal stop
    changingChatRef.current = true;

    // Stop recorder if currently recording
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }

    // Stop microphone
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
    }

    // Clear recorder references
    mediaRecorderRef.current = null;
    streamRef.current = null;

    // Clear any existing preview
    if (recordedAudio) {
      URL.revokeObjectURL(recordedAudio);
    }

    setRecordedAudio(null);
    setShowAudioPreview(false);
    setIsPlaying(false);
    setRecordingTime(0);
    setIsRecording(false);
  }

  // Remember current chat
  previousChatId.current = selectedChat.id;

}, [selectedChat]);

  

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Stop recording
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }

    // Stop microphone
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    // Reset states
    setRecordedAudio(null);
    setShowAudioPreview(false);
    setIsRecording(false);
    setRecordingTime(0);
    setIsPlaying(false);
    setText("");
  }, [selectedChat]);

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
}, [text, selectedChat, setChats]);

  useEffect(() => {
    let timer;

    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRecording]);

  //!to handle pause / play
  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, [recordedAudio]);

  console.log("sleceted message", selectedChat.messages);

  // !Open file explorer when Photo is clicked
  const handlePhotoClick = () => {
    setShowAttachmentMenu(false); // Hide attachment menu
    fileInputRef.current.click(); // Open file explorer
  };

  // !Open file explorer when document is clicked
  const handleDocumentClick = () => {
    setShowAttachmentMenu(false); // Close attachment popup
    documentInputRef.current.click(); // Open file explorer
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
      status: "sent",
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
      status: "sent",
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

    const activeChat = updatedChats.find((chat) => chat.id === selectedChat.id);

    const remainingChats = updatedChats.filter(
      (chat) => chat.id !== selectedChat.id,
    );

    const reorderedChats = [activeChat, ...remainingChats];

    setChats(reorderedChats);

    setSelectedChat(reorderedChats[0]);

    e.target.value = "";
  };

  const startRecording = async () => {
    try {
      // Ask permission to use microphone
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      // Save stream
      streamRef.current = stream;

      // Create recorder
      let options = {};

      if (MediaRecorder.isTypeSupported("audio/webm")) {
        options = { mimeType: "audio/webm" };
      } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
        options = { mimeType: "audio/mp4" };
      }

      const mediaRecorder = new MediaRecorder(stream, options);

      // Save recorder
      mediaRecorderRef.current = mediaRecorder;

      //reset recording timer
      setRecordingTime(0);

      // Temporary array for chunks
      const chunks = [];

      // Every recorded chunk comes here
      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

     mediaRecorder.onstop = () => {

  // If chat was changed while recording,
  // DON'T create audio preview
  if (changingChatRef.current) {
    changingChatRef.current = false;
    setIsRecording(false);
    return;
  }

  // Normal Stop button
  const audioBlob = new Blob(chunks, {
    type: "audio/webm",
  });

  const audioUrl = URL.createObjectURL(audioBlob);

  setRecordedAudio(audioUrl);
  setShowAudioPreview(true);
  setIsRecording(false);
};

      // Start recording
      mediaRecorder.start(1000);

      setIsRecording(true);
    } catch (error) {
      console.log(error);

      alert("Microphone permission denied");
    }
  };

  //!stop recording
  const stopRecording = () => {
    // If recorder doesn't exist, do nothing
    if (!mediaRecorderRef.current) return;

    // Stop MediaRecorder
    mediaRecorderRef.current.stop();

    // Stop microphone
    streamRef.current.getTracks().forEach((track) => track.stop());
  };

  const updateMessageStatus = (messageId, status) => {
    setChats((prevChats) =>
      prevChats.map((chat) => ({
        ...chat,
        messages: chat.messages.map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                status,
              }
            : msg,
        ),
      })),
    );

    // Keep selected chat updated
    setSelectedChat((prevSelectedChat) => {
      if (!prevSelectedChat) return prevSelectedChat;

      return {
        ...prevSelectedChat,
        messages: prevSelectedChat.messages.map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                status,
              }
            : msg,
        ),
      };
    });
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
      status: "sent",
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

    setChats(reorderedChats);

    setSelectedChat(reorderedChats[0]);

    // ✅ Simulate WhatsApp delivery
    setTimeout(() => {
      updateMessageStatus(newMessage.id, "delivered");
    }, 1000);

    // ✅ Simulate Read Receipt
    setTimeout(() => {
      updateMessageStatus(newMessage.id, "read");
    }, 3000);

    setText("");
    setIsTyping(false);
  };

  const handleDeleteAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setRecordedAudio(null);
    setShowAudioPreview(false);
    setRecordingTime(0);
    setIsPlaying(false);
  };

  const handlePlayPause = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      await audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSendAudio = () => {
    if (!recordedAudio || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      type: "audio",
      audio: recordedAudio,
      duration: recordingTime,
      sender: "me",
      status: "sent",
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

          lastMessage: "🎤 Voice message",

          time: newMessage.time,
        };
      }

      return chat;
    });

    const activeChat = updatedChats.find((chat) => chat.id === selectedChat.id);

    const remainingChats = updatedChats.filter(
      (chat) => chat.id !== selectedChat.id,
    );

    const reorderedChats = [activeChat, ...remainingChats];

    setChats(reorderedChats);
    setSelectedChat(reorderedChats[0]);

    // Reset UI
    setRecordedAudio(null);
    setShowAudioPreview(false);
    setRecordingTime(0);
    setIsPlaying(false);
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
          <button type="button">🎥 Video</button>
          <button type="button" onClick={handleDocumentClick}>
            📄 Document
          </button>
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

      {/*  */}
      {isRecording ? (
        // =========================
        // Recording UI
        // =========================
        <div className="recording-container">
          <span>🎤 Recording... {recordingTime}s</span>

          <button type="button" className="stop-btn" onClick={stopRecording}>
            ⏹ Stop
          </button>
        </div>
      ) : showAudioPreview ? (
        // =========================
        // Audio Preview UI
        // =========================
        <div className="audio-preview">
          <button
            type="button"
            className="audio-delete"
            onClick={handleDeleteAudio}
          >
            🗑️
          </button>

          <button
            type="button"
            className="audio-play"
            onClick={handlePlayPause}
          >
            {isPlaying ? "⏸️" : "▶️"}
          </button>

          <div className="audio-wave">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span className="audio-duration">{recordingTime}s</span>

          <button
            type="button"
            className="audio-send"
            onClick={handleSendAudio}
          >
            ➤
          </button>

          <audio
            ref={audioRef}
            src={recordedAudio}
            controls
            onLoadedMetadata={() => console.log("Loaded")}
            onCanPlay={() => console.log("Can play")}
            onError={(e) => console.log("Audio Error", e)}
          />
        </div>
      ) : (
        // =========================
        // Normal Input
        // =========================
        <>
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setIsTyping(true);
            }}
            placeholder="Type a message"
          />

          {text.trim() ? (
            <button
              type="submit"
              className="send-btn"
              onClick={handleSendMessage}
            >
              <IoSend />
            </button>
          ) : (
            <button type="button" className="send-btn" onClick={startRecording}>
              <FaMicrophone />
            </button>
          )}
        </>
      )}
    </form>
  );
};

export default MessageInput;
