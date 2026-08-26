import React, { useState } from "react";
import { Link } from "react-router-dom";

import { sendPasswordResetEmail } from "firebase/auth";
import auth from "../firebase/auth";

import Logo from "../components/common/Logo";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import "../styles/Login.css";

import { MdOutlineEmail } from "react-icons/md";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email) {
      setError("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email);

      setMessage(
        "Password reset email sent. Please check your inbox."
      );

      setEmail("");

    } catch (error) {
      console.error("Forgot password error:", error);

      if (error.code === "auth/user-not-found") {
        setError("No account found with this email.");
      } else if (error.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Unable to send reset email. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">

        <Logo />

        <header className="login-header">
          <h2>Forgot Password 🔐</h2>

          <p>
            Enter your registered email and we'll send
            you a password reset link.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="login-form"
        >

          <Input
            label="Email"
            icon={<MdOutlineEmail />}
            type="email"
            id="email"
            name="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

          <Button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>

        </form>

        <footer className="login-footer">

          <p>
            Remember your password?
            <Link to="/"> Login</Link>
          </p>

        </footer>

      </section>
    </main>
  );
};

export default ForgotPassword;