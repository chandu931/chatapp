import React from "react";
import { IoArchiveOutline } from "react-icons/io5";

const Archived = () => {
  return (
    <section className="archived">

      <IoArchiveOutline className="archive-icon" />

      <span>Archived</span>

    </section>
  );
};

export default Archived;