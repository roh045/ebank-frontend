import React, { useState } from "react";
import { signup } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMsg("");

    try {
      await signup({ name, email, password });
      setMsg("Signup successful! Redirecting...");
      setTimeout(() => nav("/login"), 1200);
    } catch (err) {
      setMsg(err?.response?.data || err.message || "Signup failed");
    }
  }

  return (
    <div className="login-center">
      <div className="login-box">
        <h2>Create Account</h2>

        {msg && <div className="error-box">{msg}</div>}

        <form onSubmit={submit}>
          <input 
            type="text" 
            required 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Full Name"
          />

          <input 
            type="email" 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Email"
          />

          <input 
            type="password" 
            required 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Password"
          />

          <button type="submit" className="login-btn">
            Sign Up
          </button>

        </form>
      </div>
    </div>
  );
}
