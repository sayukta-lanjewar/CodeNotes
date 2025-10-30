// src/pages/AuthPage.js
import React, { useState, useEffect } from "react";
import "./AuthPage.css";

function AuthPage({ setView }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    // Simulated login/signup using localStorage
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isLogin) {
      const existing = users.find(u => u.email === formData.email && u.password === formData.password);
      if (!existing) {
        setMessage("Invalid email or password");
        return;
      }
      localStorage.setItem("currentUser", JSON.stringify(existing));
      setCurrentUser(existing);
      setMessage("Login successful!");
      setView("landing");
    } else {
      const exists = users.find(u => u.email === formData.email);
      if (exists) {
        setMessage("Email already exists");
        return;
      }
      const newUser = { id: Date.now(), name: formData.name, email: formData.email, password: formData.password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setCurrentUser(newUser);
      setMessage("Signup successful! 🎉");
      setView("landing");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setView("auth");
  };

  return (
    <div className="auth-page">
      {currentUser ? (
        <div>
          <h2>Welcome, {currentUser.name}</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div className="auth-card">
          <h2>{isLogin ? "Login" : "Signup"}</h2>
          {!isLogin && <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} />}
          <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} />
          {!isLogin && <input type="password" name="confirmPassword" placeholder="Confirm password" value={formData.confirmPassword} onChange={handleChange} />}
          <button onClick={handleSubmit}>{isLogin ? "Login" : "Signup"}</button>
          <p className="toggle-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <span className="toggle-link" onClick={toggleForm}>{isLogin ? "Signup" : "Login"}</span>
          </p>
          {message && <p className="message">{message}</p>}
        </div>
      )}
    </div>
  );
}

export default AuthPage;
