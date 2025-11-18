import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// -------- AUTH --------
export async function signup(payload) {
  return api.post('/auth/signup', payload);
}

export async function login(payload) {
  return api.post('/auth/login', payload);
}

export async function logout() {
  return api.post('/auth/logout');
}

// -------- DASHBOARD --------
export async function getDashboardByEmail(email) {
  return api.get(`/dashboard/email/${encodeURIComponent(email)}`);
}

export async function getDashboardByAccount(accountNumber) {
  return api.get(`/dashboard/account/${accountNumber}`);
}

// -------- ACCOUNTS --------
export async function createAccount(payload) {
  return api.post('/accounts', payload);
}

export async function getUserAccounts(userId) {
  return api.get(`/accounts/user/${userId}`);
}

// -------- TRANSACTIONS --------
export async function deposit(payload) {
  return api.post('/transactions/deposit', payload);
}

export async function withdraw(payload) {
  return api.post('/transactions/withdraw', payload);
}

export async function transfer(payload) {
  return api.post('/transactions/transfer', payload);
}

export async function getTransactionsByAccount(accountId) {
  return api.get(`/transactions/account/${accountId}`);
}

// -------- LOANS (NEW) --------

// Apply for loan
export async function applyLoan(payload) {
  // { accountNumber, loanType, principal, termMonths, annualInterestRate? }
  return api.post('/loans/apply', payload);
}

// Get all loans for an account
export async function getLoansByAccount(accountNumber) {
  return api.get(`/loans/account/${encodeURIComponent(accountNumber)}`);
}

// Get single loan details
export async function getLoanById(loanId) {
  return api.get(`/loans/${loanId}`);
}

// Approve/Reject loan (admin)
export async function approveLoan(loanId, payload) {
  // { approved, annualInterestRate?, approvedBy }
  return api.put(`/loans/approve/${loanId}`, payload);
}

// Repay loan
export async function repayLoan(loanId, payload) {
  // { amount }
  return api.post(`/loans/repay/${loanId}`, payload);
}

export default api;
