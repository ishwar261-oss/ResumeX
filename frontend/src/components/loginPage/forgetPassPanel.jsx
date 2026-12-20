import React, { useState } from 'react'
import LogoImg from '../../assets/ResumeXlogo.jpg'
import PasswordField from './PasswordField.jsx'

const ForgotPasswordPanel = ({ onSignIn, onRequestPasswordReset, onResetPassword }) => {
  const [email, setEmail] = useState('')
  const [resetToken, setResetToken] = useState(() => new URLSearchParams(window.location.search).get('resetToken') || '')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const requestReset = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const result = await onRequestPasswordReset(email)
      setMessage(result.message)
      if (result.resetToken) setResetToken(result.resetToken)
    } catch (requestError) {
      setError(requestError.message || 'Could not request a password reset.')
    } finally {
      setLoading(false)
    }
  }

  const completeReset = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const result = await onResetPassword(resetToken, newPassword)
      setMessage(result.message)
      setResetToken('')
      setNewPassword('')
    } catch (requestError) {
      setError(requestError.message || 'Could not reset the password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="loginPage-left forgot-password-panel">
      <div className="loginPg-left-top forgot-top">
        <div id="logo-container">
          <img src={LogoImg} alt="ResumeX Logo" />
          <h1><span id="left-heading">Resume</span><span id="left-logo-x">X</span></h1>
        </div>
        <div id="welcome-greet" className="forgot-heading">
          <h1><span id="wel-greet-span">Forgot Password?</span></h1>
          <h3><span id="left-greet-span2">Enter your email address to receive password reset instructions.</span></h3>
        </div>
      </div>

      {!resetToken ? <form className="forgot-password-center" onSubmit={requestReset}>
        <div className="login-input">
          <input type="email" placeholder="Email address" aria-label="Email address" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} />
        </div>
        {message && <p className="forgot-status" role="status">{message}</p>}
        {error && <p className="login-error" role="alert">{error}</p>}
        <button type="submit" className="signin-btn" disabled={loading}>{loading ? 'Please wait…' : 'Send Reset Link'} <span>→</span></button>
      </form> : <form className="forgot-password-center forgot-reset-form" onSubmit={completeReset}>
        <p className="forgot-status" role="status">Local development reset token. Email delivery is not configured yet.</p>
        <label className="forgot-token-field">Reset token<input value={resetToken} onChange={event => setResetToken(event.target.value)} required /></label>
        <PasswordField placeholder="New password (at least 8 characters)" autoComplete="new-password" minLength={8} required value={newPassword} onChange={event => setNewPassword(event.target.value)} />
        {message && <p className="forgot-status" role="status">{message}</p>}
        {error && <p className="login-error" role="alert">{error}</p>}
        <button type="submit" className="signin-btn" disabled={loading}>{loading ? 'Please wait…' : 'Reset Password'} <span>→</span></button>
      </form>}

      <div className="forgot-password-bottom">
        <div className="forgot-divider"></div>
        <div className="forgot-remember"><p>Remember password?</p><a href="#" onClick={event => { event.preventDefault(); onSignIn() }}>Sign In <span>→</span></a></div>
        <div className="forgot-back"><a href="#" onClick={event => { event.preventDefault(); onSignIn() }}><span>←</span> Back to Sign In</a></div>
      </div>
    </div>
  )
}

export default ForgotPasswordPanel
