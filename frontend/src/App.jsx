import React, { useState } from 'react'
import LoginPg from './components/loginPg.jsx';
import Dashboard from './components/dashboard/dashboard.jsx';
import { API_BASE_URL } from './config.js';

const AUTH_STORAGE_KEY = 'resumex-authenticated';
const USER_STORAGE_KEY = 'resumex-user-id';
const TOKEN_STORAGE_KEY = 'resumex-access-token';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)) && localStorage.getItem(AUTH_STORAGE_KEY) === 'true');
  const [userId, setUserId] = useState(() => localStorage.getItem(USER_STORAGE_KEY) || '');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [googleError, setGoogleError] = useState('');

  const setSignedIn = (account) => {
    setLoginError('');
    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    localStorage.setItem(USER_STORAGE_KEY, account.email);
    localStorage.setItem(TOKEN_STORAGE_KEY, account.accessToken);
    setUserId(account.email);
    setIsAuthenticated(true);
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userId, password }),
      });
      if (!response.ok) throw new Error(response.status === 401 ? 'Invalid email or password.' : 'Could not sign in.');
      setSignedIn(await response.json());
    } catch (error) {
      setLoginError(error.message || 'Cannot reach the API. Make sure the backend is running.');
    }
  };

  const handleRegister = async (account) => {
    setRegisterError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(account),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not create account.');
      setSignedIn(result);
    } catch (error) {
      setRegisterError(error.message || 'Cannot reach the API. Make sure the backend is running.');
    }
  };

  const handleGoogleLogin = async (credential) => {
    setGoogleError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail || result.message || 'Google sign-in failed.');
      setSignedIn(result);
    } catch (error) {
      setGoogleError(error.message || 'Cannot reach the API. Make sure the backend is running.');
    }
  };

  const handleRequestPasswordReset = async (email) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Could not request a password reset.');
    return result;
  };

  const handleResetPassword = async (token, newPassword) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Could not reset the password.');
    return result;
  };

  const handleLogout = () => {
    const accessToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (accessToken) fetch(`${API_BASE_URL}/api/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${accessToken}` } }).catch(() => {});
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setIsAuthenticated(false);
    setUserId('');
    setPassword('');
    setLoginError('');
  };

  const handleExpiredSession = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setIsAuthenticated(false);
    setUserId('');
    setPassword('');
    setLoginError('Your session has expired. Sign in again to save your resume to your account. Your browser draft is preserved.');
  };

  return (
    isAuthenticated ? (
      <div className='dashboard-page'>
        <Dashboard onLogout={handleLogout} onAuthExpired={handleExpiredSession} userId={userId} accessToken={localStorage.getItem(TOKEN_STORAGE_KEY)} />
      </div>
    ) : (
      <div className='loginPage-container'>
        <LoginPg
          userId={userId}
          password={password}
          loginError={loginError}
          onUserIdChange={(event) => setUserId(event.target.value)}
          onPasswordChange={(event) => setPassword(event.target.value)}
          onLogin={handleLogin}
          onRegister={handleRegister}
          registerError={registerError}
          onGoogleLogin={handleGoogleLogin}
          googleError={googleError}
          onGoogleError={setGoogleError}
          onRequestPasswordReset={handleRequestPasswordReset}
          onResetPassword={handleResetPassword}
        />
      </div>
    )
  )
}

export default App;
