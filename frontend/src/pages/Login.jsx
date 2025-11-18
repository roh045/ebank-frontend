import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import "../App.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    setMsg('');
    try {
      await login({ email, password });
      onLogin(email);
      nav('/dashboard');
    } catch (err) {
      setMsg(err?.response?.data || err.message || 'Login failed');
    }
  }

  return (
    <div className="login-center">
      <div className="login-box">
        <h2>Login</h2>

        {msg && <div className="error-box">{msg}</div>}

        <form onSubmit={submit}>
          <input 
            type="email" 
            required 
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            placeholder="Email"
          />

          <input 
            type="password" 
            required 
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            placeholder="Password"
          />

          <button type="submit" className="login-btn">Login</button>

          {/* Signup link */}
          <p className="signup-text">
            Don't have an account?{" "}
            <span onClick={() => nav('/signup')}>Signup</span>
          </p>

        </form>
      </div>
    </div>
  );
}
