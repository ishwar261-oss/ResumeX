import React from 'react'
import LogoImg from '../../assets/ResumeXlogo.jpg'
const NavPanel = () => {
  return (
    <div className='dash-navpanel'>
        <div className='navbar-top'>
            <div className='navbar-brand'>
                <span className='navbar-logo'>
                    <img src={LogoImg} alt="" />
                </span>
                <h1 className='navbar-brand-name'><span>Resume</span><span>X</span></h1>
            </div>
        </div>
        <div className='navbar-bottom'>
            <div className='navigations'>
                <a href="#dashboard" class="nav-item active">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5" />
          <path d="M9.5 21v-6a2.5 2.5 0 0 1 5 0v6" />
        </svg>
        <span>Dashboard</span>
      </a>
            </div>
            <div className='navigations'>
                <a href="#my-resumes" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <polyline points="14 3 14 8 19 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
        <span>My Resumes</span>
      </a>
            </div>
            <div className='navigations'>
                <a href="#templates" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
        <span>Templates</span>
      </a>
            </div>
            <div className='navigations'>
                <a href="#ai-assistant" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6L10 3z" />
          <path d="M18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14z" />
        </svg>
        <span>AI Assistant</span>
      </a>
            </div>
            <div className='navigations'>
                <a href="#profile" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="3.75" />
          <path d="M5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5" />
        </svg>
        <span>Profile</span>
      </a>
            </div>
            <div className='navigations'> <a href="#settings" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        <span>Settings</span>
      </a></div>
            <div className='navigations'>
                 <a href="#logout" class="nav-item">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
          <polyline points="15 16 19 12 15 8" />
          <line x1="19" y1="12" x2="9" y2="12" />
        </svg>
        <span>Logout</span>
      </a>
            </div>
        
        </div>
    </div>
  )
}

export default NavPanel;