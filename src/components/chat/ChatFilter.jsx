import React from "react";
import FilterButton from "./FilterButton";

const ChatFilter = () => {
  return (
    <section className="chat-filter">

      <FilterButton title="All" active />

      <FilterButton title="Unread" />

      <FilterButton title="Groups" />

      <FilterButton title="Favorites" />

    </section>
  );
};

export default ChatFilter;