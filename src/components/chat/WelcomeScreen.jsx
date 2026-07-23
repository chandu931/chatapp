import React from "react";
import "../../styles/WelcomeScreen.css";
import {
  FiFileText,
  FiUserPlus
} from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import welcomeUrl from "../../assets/images/welcomescreen.png"

const WelcomeScreen = () => {
  return (
    <section className="welcome-screen">

      <div className="welcome-container">

        <div className="welcome-card">

          <img
            src={welcomeUrl}
            alt="whatsapp"
            className="welcome-image"
          />

          <h2>Download WhatsApp for Windows</h2>

          <p>
            Get extra features like voice and video calling,
            <br />
            screen sharing and more.
          </p>

          <button className="download-btn">
            Download
          </button>

        </div>

        <div className="welcome-actions">

          <div className="action-item">
            <div className="action-icon">
              <FiFileText />
            </div>
            <span>Send document</span>
          </div>

          <div className="action-item">
            <div className="action-icon">
              <FiUserPlus />
            </div>
            <span>Add contact</span>
          </div>

          <div className="action-item">
            <div className="action-icon">
              <BsStars />
            </div>
            <span>Ask Meta AI</span>
          </div>

        </div>

      </div>

    </section>
  );
};

export default WelcomeScreen;