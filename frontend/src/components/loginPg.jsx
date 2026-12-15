import React, { useState } from 'react'
import RightContent from "./loginPage/rightContent.jsx";
import LeftContent from "./loginPage/leftContent.jsx";
import RegisterPanel from './loginPage/registerPanel.jsx';
import ForgotPasswordPanel from './loginPage/forgetPassPanel.jsx';

const LoginPg = () => {

    const [activePanel, setActivePanel] = useState('login');
  return (
    <div className='loginPage'>
      {activePanel === 'login' && (
        <LeftContent
          onCreateAccount={() => setActivePanel('register')}
          onForgotPassword={() => setActivePanel('forgot')}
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
