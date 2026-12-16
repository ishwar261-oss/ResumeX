import React, { useState } from 'react'
import RightContent from "./loginPage/rightContent.jsx";
import LeftContent from "./loginPage/leftContent.jsx";
import RegisterPanel from './loginPage/registerPanel.jsx';
import ForgotPasswordPanel from './loginPage/forgetPassPanel.jsx';

const LoginPg = ({ userId, password, loginError, onUserIdChange, onPasswordChange, onLogin }) => {

    const [activePanel, setActivePanel] = useState('login');
  return (
    <div className='loginPage'>
      {activePanel === 'login' && (
        <LeftContent
          onCreateAccount={() => setActivePanel('register')}
          onForgotPassword={() => setActivePanel('forgot')}
          userId={userId}
          password={password}
          loginError={loginError}
          onUserIdChange={onUserIdChange}
          onPasswordChange={onPasswordChange}
          onLogin={onLogin}
        />
      )}

      {activePanel === 'register' && (
        <RegisterPanel
          onSignIn={() => setActivePanel('login')}
        />
      )}

      {activePanel === 'forgot' && (
        <ForgotPasswordPanel
          onSignIn={() => setActivePanel('login')}
        />
      )}
      <RightContent/>
    </div>
  )
}

export default LoginPg;
