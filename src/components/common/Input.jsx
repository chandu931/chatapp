import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Input = ({ label, icon, type = "text", id, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>

      <div className="input-wrapper">
        {/* Left Icon */}
        {icon && <span className="input-icon">{icon}</span>}

        {/* Input */}
        <input
          id={id}
          type={
            type === "password" ? (showPassword ? "text" : "password") : type
          }
          {...props}
        />

        {/* Right Eye Icon */}
        {type === "password" && (
          <span className="eye-icon" onClick={togglePassword}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
