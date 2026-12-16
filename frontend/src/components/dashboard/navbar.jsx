import React from 'react'

const Navbar = () => {
  return (
    <div className='head-navbar'>
       <div class="searchbar-wrapper">
    <svg class="search-icon" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
    <input
      type="text"
      class="search-input"
      placeholder="Search templates, resumes..."
      aria-label="Search templates, resumes"
    />
  </div>

    <div class="navbar-right">
    <button type="button" class="icon-btn" aria-label="Toggle theme">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
        <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
        <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
        <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
      </svg>
    </button>

   <button type="button" class="icon-btn" aria-label="Notifications">
      <svg viewBox="0 0 24 24">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
      <span class="notif-dot"></span>
    </button>
   <button type="button" class="profile-trigger" aria-label="Account menu">
      <div class="avatar-circle">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#4f46e5" stroke-width="1.8">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
        </svg>
      </div>
      <svg class="chevron-icon" viewBox="0 0 24 24">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  </div>

    </div>
  )
}

export default Navbar;