import React, { useState } from 'react'
import LogoImage from '../../assets/ResumeXlogo.jpg'
import GoogleSignInButton from './GoogleSignInButton.jsx'
import PasswordField from './PasswordField.jsx'
const RegisterPanel = ({ onSignIn, onRegister, registerError, onGoogleLogin, googleError, onGoogleError }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const submit = async (event) => {
    event.preventDefault()
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    await onRegister({ name, email, password })
  }
  return (
    <div className='register-panel'>
        <div className='register-panel-top'>
            <div className='register-panel-top1'>
            <img src={LogoImage} alt="logoimage" id ='register-panel-logo'/>
            <h1>Resume<span id ='regiserX'>X</span></h1>
            </div>
            <div className='register-panel-top2'>
            <h2>Create an Account</h2>
            <h4>Join ResumeX to build your proffesional dream resume.</h4>
            </div>
        </div>
        <form className='register-panel-center' onSubmit={submit}>
             <div className="login-input register-name-field">
        <input type="text" placeholder="Full name" required value={name} onChange={e => setName(e.target.value)} />
    </div>

    <div className="login-input">
        <input type="email" placeholder="Email address" required value={email} onChange={e => setEmail(e.target.value)} />
    </div>

    <PasswordField placeholder="Password (at least 8 characters)" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} />

    <PasswordField placeholder="Confirm password" autoComplete="new-password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        {error && <p className="login-error" role="alert">{error}</p>}
        {registerError && <p className="login-error" role="alert">{registerError}</p>}
        <div className='register-panel-bottom'>
    <button type="submit" className="signin-btn">
        Create Account <span>→</span>
    </button>

    <div className="login-divider">
        <span></span>
        <p>or continue with</p>
        <span></span>
    </div>

    <GoogleSignInButton onCredential={onGoogleLogin} onError={onGoogleError} />
    {googleError && <p className="login-error" role="alert">{googleError}</p>}

    <div className="create-account">
        <p>Already have an account?</p>
      <a href="#" onClick={(e) => {
    e.preventDefault()
    onSignIn()
}}>
            Sign In <span id="span-arrow">→</span>
        </a>
    </div>
        </div>
        </form>
    </div>
  )
}

export default RegisterPanel;
