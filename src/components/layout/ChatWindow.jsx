import React from 'react'
import ChatHeader from '../chat/ChatHeader'
import MessageList from '../chat/MessageList'
import MessageInput from '../chat/MessageInput'

const ChatWindow = () => {
  return (
    <>
      <section className="chat-window">
        <ChatHeader />

        <MessageList />

        <MessageInput />
      </section>
    </>
  )
}

export default ChatWindow