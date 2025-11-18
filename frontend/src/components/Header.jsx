import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../services/api';

export default function Header({ userEmail, setUserEmail }) {
  const nav = useNavigate();
  const location = useLocation();

  async function handleLogout() {
    try { await logout(); } catch (e) {}
    localStorage.removeItem('userEmail');
    setUserEmail(null);
    nav('/login');
  }

  return (
    <header className="navbar">
      
      <div className="navbar-title">E-Bank</div>

      <nav className="navbar-links">

        {/* When user is NOT logged in */}
        {!userEmail && (
          <>
            {location.pathname === '/signup' && (
              <Link to="/login">Login</Link>
            )}
          </>
        )}

        {/* When user IS logged in */}
        {userEmail && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/accounts">Accounts</Link>
            <Link to="/transactions">Transactions</Link>

            {/* ⭐ Loans */}
            <Link to="/loan/apply">Apply Loan</Link>
            <Link to="/loan/list">My Loans</Link>

            {/* ⭐ CARDS SECTION (NEW) */}
            <Link to="/cards">Cards</Link>
            <Link to="/cards/create">Create Card</Link>

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}

      </nav>

    </header>
  );
}
