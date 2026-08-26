import React from "react";
import { IoCheckmark, IoCheckmarkDone } from "react-icons/io5";

const MessageFooter = ({ message }) => {
  return (
    <div className="message-footer">
      <span className="message-time">
        {message.time}
      </span>

      {message.sender === "me" && (
        <>
          {message.status === "sent" && (
            <IoCheckmark />
          )}

          {message.status === "delivered" && (
            <IoCheckmarkDone />
          )}

          {message.status === "read" && (
            <IoCheckmarkDone className="read-tick" />
          )}
        </>
      )}
    </div>
  );
};

export default MessageFooter;