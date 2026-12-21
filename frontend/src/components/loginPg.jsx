import React, { useState } from 'react'
import RightContent from "./loginPage/rightContent.jsx";
import LeftContent from "./loginPage/leftContent.jsx";
import RegisterPanel from './loginPage/registerPanel.jsx';

const LoginPg = ({ userId, password, loginError, onUserIdChange, onPasswordChange, onLogin, onRegister, registerError, onGoogleLogin, googleError, onGoogleError }) => {

    const [activePanel, setActivePanel] = useState('login');
  return (
    <div className='loginPage'>
      {activePanel === 'login' && (
        <LeftContent
          onCreateAccount={() => setActivePanel('register')}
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

      <RightContent/>
    </div>
  )
}

export default LoginPg;
