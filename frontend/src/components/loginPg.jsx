import React, { useState } from 'react'
import RightContent from "./loginPage/rightContent.jsx";
import LeftContent from "./loginPage/leftContent.jsx";
import RegisterPanel from './loginPage/registerPanel.jsx';
import ForgotPasswordPanel from './loginPage/forgetPassPanel.jsx';

const LoginPg = ({ userId, password, loginError, onUserIdChange, onPasswordChange, onLogin, onRegister, registerError, onGoogleLogin, googleError, onGoogleError, onRequestPasswordReset, onResetPassword }) => {

    const [activePanel, setActivePanel] = useState(() => new URLSearchParams(window.location.search).has('resetToken') ? 'forgot' : 'login');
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
          onGoogleLogin={onGoogleLogin}
          googleError={googleError}
          onGoogleError={onGoogleError}
        />
      )}

      {activePanel === 'register' && (
        <RegisterPanel
          onSignIn={() => setActivePanel('login')}
          onRegister={onRegister}
          registerError={registerError}
          onGoogleLogin={onGoogleLogin}
          googleError={googleError}
          onGoogleError={onGoogleError}
        />
      )}

      {activePanel === 'forgot' && (
        <ForgotPasswordPanel
          onSignIn={() => setActivePanel('login')}
          onRequestPasswordReset={onRequestPasswordReset}
          onResetPassword={onResetPassword}
        />
      )}
      <RightContent/>
    </div>
  )
}

export default LoginPg;
