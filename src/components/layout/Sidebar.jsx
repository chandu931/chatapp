import React, { useState } from "react";
import ProfilePreview from "../chat/ProfilePreview";
import SearchUser from "../chat/SearchUser";
import ChatList from "../chat/ChatList";
import "../../styles/Sidebar.css";
import ChatFilter from "../chat/ChatFilter";
import Archived from "../chat/Archived";

const Sidebar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <aside className="sidebar">
        <ProfilePreview />

        <SearchUser searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ChatFilter />
        <Archived />
        <ChatList searchTerm={searchTerm}/>
      </aside>
    </>
  );
};

export default Sidebar;
