import React from 'react'
import LogoImg from '../../assets/ResumeXlogo.jpg'
import GoogleSignInButton from './GoogleSignInButton.jsx'
import PasswordField from './PasswordField.jsx'
const LeftContent = ({
  onCreateAccount,
  onForgotPassword,
  userId,
  password,
  loginError,
  onUserIdChange,
  onPasswordChange,
  onLogin,
  onGoogleLogin,
  googleError,
  onGoogleError,
}) => {
  return (
    <div className='loginPage-left'>
        <div className='loginPg-left-top'>
            <div id='logo-container'>
                <img src={LogoImg} alt="" />
                <h1><span id='left-heading'>Resume</span><span id='left-logo-x'>X</span></h1>
            </div>
            <div id='welcome-greet'>
                <h1><span id='wel-greet-span'>Welcome Back!</span></h1>
                <h3><span id='left-greet-span2'>Sign in to continue building your dream career</span></h3>
            </div>
        </div>
        <form className='loginPg-left-bottom' onSubmit={onLogin}>
          <div className="login-input">
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            autoComplete="username"
            required
            value={userId}
            onChange={onUserIdChange}
          />
        </div>
          <PasswordField placeholder="Password" autoComplete="current-password" required value={password} onChange={onPasswordChange} />
        
        {loginError && <p className="login-error" role="alert">{loginError}</p>}
          <div className="login-options">

          <label>
            <input type="checkbox" defaultChecked />
            <span>Remember me</span>
          </label>

          <a
  href="#"
  onClick={(e) => {
    e.preventDefault()
    onForgotPassword()
  }}
>Forgot password?</a>

        </div>
         <button type="submit" className="signin-btn">
          Sign In <span>→</span>
        </button>
         <div className="login-divider">
          <span></span>
          <p>or continue with</p>
          <span></span>
        </div>
         <GoogleSignInButton onCredential={onGoogleLogin} onError={onGoogleError} />
         {googleError && <p className="login-error" role="alert">{googleError}</p>}
         <div className="create-account">
          <p>Don't have an account?</p>
         <a href="#" onClick={(e) => {
    e.preventDefault()
    onCreateAccount()
}}>Create account <span id='span-arrow'><i className="ri-arrow-right-long-line"></i></span></a>
        </div>
        </form>
    </div>
  )
}

export default LeftContent;
