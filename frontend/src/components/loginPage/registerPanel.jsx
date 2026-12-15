import React from 'react'
import LogoImage from '../../assets/ResumeXlogo.jpg'
const RegisterPanel = ({onSignIn }) => {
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
        <div className='register-panel-center'>
             <div className="login-input register-name-field">
        <input type="text" placeholder="Full name" />
    </div>

    <div className="login-input">
        <input type="email" placeholder="Email address" />
    </div>

    <div className="login-input">
        <input type="password" placeholder="Password" />
    </div>

    <div className="login-input">
        <input type="password" placeholder="Confirm password" />
    </div>
        </div>
        <div className='register-panel-bottom'>
    <button type="button" className="signin-btn">
        Create Account <span>→</span>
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
        <p>Already have an account?</p>
      <a href="#" onClick={(e) => {
    e.preventDefault()
    onSignIn()
}}>
            Sign In <span id="span-arrow">→</span>
        </a>
    </div>
        </div>
    </div>
  )
}

export default RegisterPanel;