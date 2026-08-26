import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/common/Logo";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import "../styles/Login.css";

import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";

import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/auth";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  // -----------------------------
  // Handle input changes
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // Handle Login
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Basic validation
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      // Firebase Login
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      console.log("Logged in user:", user);
      console.log("UID:", user.uid);
      console.log("Email:", user.email);

      // Login successful
      navigate("/app/home");

    } catch (error) {
      console.error("Login error:", error);

      // Firebase error handling
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/user-not-found"
      ) {
        setError("Invalid email or password");
      } else if (error.code === "auth/invalid-email") {
        setError("Please enter a valid email");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later");
      } else {
        setError("Login failed. Please try again");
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
          <h2>Welcome Back 👋</h2>
          <p>Login to continue to WhatsApp Clone</p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="login-form"
        >

          {/* EMAIL */}

          <Input
            label="Email"
            icon={<MdOutlineEmail />}
            type="email"
            id="email"
            name="email"
            placeholder="Enter your Email"
            value={email}
            onChange={handleChange}
          />

          {/* PASSWORD */}

          <Input
            label="Password"
            icon={<RiLockPasswordLine />}
            type="password"
            id="password"
            name="password"
            placeholder="Enter your Password"
            value={password}
            onChange={handleChange}
          />

          {/* FORGOT PASSWORD */}

          <div className="forgot-password">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {/* ERROR */}

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {/* LOGIN BUTTON */}

          <Button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

        </form>

        <footer className="login-footer">

          <p>or continue with</p>

          <Button className="google-btn">
            <FcGoogle
              size={22}
              className="google-icon"
            />

            Continue with Google
          </Button>

          <p>
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </footer>

      </section>
    </main>
  );
};

export default Login;