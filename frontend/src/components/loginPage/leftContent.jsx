import React from 'react'
import LogoImg from '../../assets/ResumeXlogo.jpg'
const LeftContent = ({
  onCreateAccount,
  onForgotPassword,
  userId,
  password,
  loginError,
  onUserIdChange,
  onPasswordChange,
  onLogin,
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
            type="text"
            placeholder="User ID"
            aria-label="User ID"
            autoComplete="username"
            required
            value={userId}
            onChange={onUserIdChange}
          />
        </div>
          <div className="login-input">
          <input
            type="password"
            placeholder="Password"
            aria-label="Password"
            autoComplete="current-password"
            required
            value={password}
            onChange={onPasswordChange}
          />
        </div>
        <p className="demo-credentials">Demo login: user1 / password123</p>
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
         <button type="button" className="google-btn">

          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
          />

          Continue with Google

        </button>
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