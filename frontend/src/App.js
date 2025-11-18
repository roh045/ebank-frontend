import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

// Existing Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import CreateAccount from './pages/CreateAccount';
import Transactions from './pages/Transactions';
import TransactionHistory from './pages/TransactionHistory';

// Loan Pages (NEW)
import LoanApply from './pages/LoanApply';
import LoanList from './pages/LoanList';
import LoanDetails from './pages/LoanDetails';
import LoanApproval from './pages/LoanApproval';

// Cards Pages (NEW)
import CardsPage from './pages/cards/CardsPage';
import CreateCardPage from './pages/cards/CreateCardPage';
import CardDetailsPage from './pages/cards/CardDetailsPage';


export default function App() {
  const [userEmail, setUserEmail] = useState(
    localStorage.getItem("userEmail") || null
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Navigation Bar */}
      <Header userEmail={userEmail} setUserEmail={setUserEmail} />

      {/* Main Page Container */}
      <main className="max-w-5xl mx-auto p-6">
        <Routes>

          {/* Default route */}
          <Route
            path="/"
            element={
              userEmail ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
            }
          />

          {/* Login */}
          <Route
            path="/login"
            element={
              <Login
                onLogin={(email) => {
                  localStorage.setItem("userEmail", email);
                  setUserEmail(email);
                }}
              />
            }
          />

          {/* Signup */}
          <Route
            path="/signup"
            element={
              <Signup
                onSignup={(email) => {
                  localStorage.setItem("userEmail", email);
                  setUserEmail(email);
                }}
              />
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Accounts */}
          <Route
            path="/accounts"
            element={
              <ProtectedRoute>
                <Accounts />
              </ProtectedRoute>
            }
          />

          {/* Create Account */}
          <Route
            path="/accounts/create"
            element={
              <ProtectedRoute>
                <CreateAccount />
              </ProtectedRoute>
            }
          />

          {/* Transactions */}
          <Route
            path="/transactions"
            element={
              <ProtectedRoute>
                <Transactions />
              </ProtectedRoute>
            }
          />

          {/* Transaction History */}
          <Route
            path="/transactions/account/:accountId"
            element={
              <ProtectedRoute>
                <TransactionHistory />
              </ProtectedRoute>
            }
          />

          {/* ===================== LOAN ROUTES (NEW) ===================== */}

          {/* Apply Loan */}
          <Route
            path="/loan/apply"
            element={
              <ProtectedRoute>
                <LoanApply />
              </ProtectedRoute>
            }
          />

          {/* List User Loans */}
          <Route
            path="/loan/list"
            element={
              <ProtectedRoute>
                <LoanList />
              </ProtectedRoute>
            }
          />

          {/* Loan Details */}
          <Route
            path="/loan/:loanId"
            element={
              <ProtectedRoute>
                <LoanDetails />
              </ProtectedRoute>
            }
          />

          {/* Loan Approval (Admin Only - Optional) */}
          <Route
            path="/loan/approval"
            element={
              <ProtectedRoute>
                <LoanApproval />
              </ProtectedRoute>
            }
          />

          {/* ===================== CARD ROUTES (NEW) ===================== */}

          {/* ===================== CARD ROUTES ===================== */}

<Route
  path="/cards"
  element={
    <ProtectedRoute>
      <CardsPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/cards/create"
  element={
    <ProtectedRoute>
      <CreateCardPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/cards/:cardId"
  element={
    <ProtectedRoute>
      <CardDetailsPage />
    </ProtectedRoute>
  }
/>


        </Routes>
      </main>
    </div>
  );
}
