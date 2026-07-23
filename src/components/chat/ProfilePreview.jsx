
import React from "react";
import "../../styles/Sidebar.css";

import { FaUserCircle } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";

const ProfilePreview = () => {
  return (
    <section className="profile-preview">

      <div className="profile-left">

        <div className="profile-avatar">
          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="Profile"
            className="profile-avatar-img"
          />
        </div>

        <div className="profile-info">
          <h4>Chandana</h4>
          <p>Online</p>
        </div>

      </div>

      <div className="profile-right">

        <IoSettingsOutline className="profile-icon" />

        <BsThreeDotsVertical className="profile-icon" />

      </div>

    </section>
  );
};

export default ProfilePreview;