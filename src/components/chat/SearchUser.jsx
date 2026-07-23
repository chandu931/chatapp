import React from "react";
import { IoSearchOutline } from "react-icons/io5";
import "../../styles/Sidebar.css";

const SearchUser = ({ searchTerm, setSearchTerm }) => {
  return (
    <section className="search-user">
      <div className="search-box">
        <IoSearchOutline className="search-icon" />

        <input
          type="text"
          placeholder="Search or start new chat"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {searchTerm && (
        <button
          className="clear-search"
          onClick={() => setSearchTerm("")}
          type="button"
        >
          ✕
        </button>
      )}
    </section>
  );
};

export default SearchUser;
