import React from "react";

const FilterButton = ({ title, active }) => {
  return (
    <button
      className={`filter-btn ${active ? "active-filter" : ""}`}
    >
      {title}
    </button>
  );
};

export default FilterButton;