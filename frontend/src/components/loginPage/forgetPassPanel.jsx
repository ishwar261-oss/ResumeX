
import React from 'react'
import LogoImg from '../../assets/ResumeXlogo.jpg'

const ForgotPasswordPanel = ({ onSignIn }) => {
  return (
    <div className="loginPage-left forgot-password-panel">
      <div className="loginPg-left-top forgot-top">

        <div id="logo-container">
          <img src={LogoImg} alt="ResumeX Logo" />

          <h1>
            <span id="left-heading">Resume</span>
            <span id="left-logo-x">X</span>
          </h1>
        </div>

        <div id="welcome-greet" className="forgot-heading">
          <h1>
            <span id="wel-greet-span">Forgot Password?</span>
          </h1>

          <h3>
            <span id="left-greet-span2">
              Enter your email address to receive password
              reset instructions
            </span>
          </h3>
        </div>

      </div>

      <div className="forgot-password-center">

        <div className="login-input">
          <input
            type="email"
            placeholder="Email address"
          />
        </div>

        <button type="button" className="signin-btn">
          Send Reset Link <span>→</span>
        </button>

      </div>

      <div className="forgot-password-bottom">

        <div className="forgot-divider"></div>

        <div className="forgot-remember">
          <p>Remember password?</p>

          <a href="#" onClick={(e) => {
            e.preventDefault()
            onSignIn()
          }}>
            Sign In <span>→</span>
          </a>
        </div>

        <div className="forgot-back">
          <a href="#" onClick={(e) => {
            e.preventDefault()
            onSignIn()
          }}>
            <span>←</span> Back to Sign In
          </a>
        </div>

      </div>

    </div>
  )
}

export default ForgotPasswordPanel
