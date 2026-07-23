import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/common/Logo";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import "../styles/Login.css";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Temporary navigation
    navigate("/app/home");
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <Logo />

        <header className="login-header">
          <h2>Welcome Back 👋</h2>
          <p>Login to continue to WhatsApp Clone</p>
        </header>
        

        <form onSubmit={handleSubmit} className="login-form">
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
          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
          <Button type="submit" className="primary-btn">
            Login
          </Button>
        </form>
        <footer className="login-footer">
          <p>or continue with</p>

          <Button className="google-btn">
            <FcGoogle size={22} className="google-icon" />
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

export default Register;
