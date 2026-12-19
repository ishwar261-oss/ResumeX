import React, { useState } from 'react'
import LoginPg from './components/loginPg.jsx';
import Dashboard from './components/dashboard/dashboard.jsx';

const demoUsers = [
  { id: 'user1', password: 'password123' },
  { id: 'demo', password: 'demo123' },
];

const AUTH_STORAGE_KEY = 'resumex-authenticated';
const USER_STORAGE_KEY = 'resumex-user-id';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem(AUTH_STORAGE_KEY) === 'true');
  const [userId, setUserId] = useState(() => localStorage.getItem(USER_STORAGE_KEY) || '');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();
    const user = demoUsers.find(
      (candidate) =>
        candidate.id === userId.trim() && candidate.password === password,
    );

    if (!user) {
      setLoginError('Invalid user ID or password.');
      return;
    }

    setLoginError('');
    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    localStorage.setItem(USER_STORAGE_KEY, user.id);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setIsAuthenticated(false);
    setUserId('');
    setPassword('');
    setLoginError('');
  };

  return (
    isAuthenticated ? (
      <div className='dashboard-page'>
        <Dashboard onLogout={handleLogout} userId={userId} />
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
        />
      </div>
    )
  )
}

export default App;
