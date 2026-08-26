import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/common/Logo";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import "../styles/Login.css";

import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";

import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import db from "../firebase/firestore";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { fullname, email, password, confirmPassword } = formData;

  const inputFields = [
    {
      icon: <FaRegUser />,
      type: "text",
      id: "fullname",
      name: "fullname",
      placeholder: "Enter your Full Name",
    },
    {
      icon: <MdOutlineEmail />,
      type: "email",
      id: "email",
      name: "email",
      placeholder: "Enter your Email",
    },
    {
      icon: <RiLockPasswordLine />,
      type: "password",
      id: "password",
      name: "password",
      placeholder: "Enter your Password",
    },
    {
      icon: <RiLockPasswordLine />,
      type: "password",
      id: "confirmPassword",
      name: "confirmPassword",
      placeholder: "Confirm your Password",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check password confirmation
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Check password length
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      // Create Firebase Authentication user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        fullname: fullname,
        email: user.email,
        uid: user.uid,
        avatar: "",
        online: false,
        lastSeen: null,
        createdAt: new Date(),
      });

      console.log("Firebase user created:", user);

      alert("Registration successful!");

      navigate("/");
    } catch (error) {
      console.error("Registration error:", error);

      if (error.code === "auth/email-already-in-use") {
        alert("This email is already registered.");
      } else if (error.code === "auth/invalid-email") {
        alert("Please enter a valid email.");
      } else if (error.code === "auth/weak-password") {
        alert("Password must be at least 6 characters.");
      } else {
        alert("Registration failed. Please try again.");
      }
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <Logo />

        <header className="login-header">
          <h2>Create Your Account ✨</h2>
          <p>SignUp to get started</p>
        </header>

        <form onSubmit={handleSubmit} className="login-form">
          {inputFields.map((field) => (
            <Input
              key={field.id}
              icon={field.icon}
              type={field.type}
              id={field.id}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
            />
          ))}

          <Button type="submit" className="primary-btn">
            Register
          </Button>
        </form>

        <footer className="login-footer">
          <p>or continue with</p>

          <Button className="google-btn">
            <FcGoogle size={22} className="google-icon" />
            Continue with Google
          </Button>

          <p>
            Already have an account?
            <Link to="/"> Login</Link>
          </p>
        </footer>
      </section>
    </main>
  );
};

export default Register;
