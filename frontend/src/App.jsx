import React, { useState } from 'react'
import LoginPg from './components/loginPg.jsx';
import Dashboard from './components/dashboard/dashboard.jsx';

const demoUsers = [
  { id: 'user1', password: 'password123' },
  { id: 'demo', password: 'demo123' },
];

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState('');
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
    setIsAuthenticated(true);
  };

  return (
    isAuthenticated ? (
      <div className='dashboard-page'>
        <Dashboard/>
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
