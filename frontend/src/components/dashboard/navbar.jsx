import React from 'react'
import { Search, Sun, Moon, Bell, ChevronDown, ArrowLeft } from 'lucide-react'

export default function Navbar({ title = '', onNavigate, theme = 'light', onToggleTheme }) {
  const editor = title === 'My Professional Resume'
  return <header className={`head-navbar ${editor ? 'editor-navbar' : ''}`}>
    {editor ? <div className="editor-nav-title"><button type="button" onClick={() => onNavigate('templates')}><ArrowLeft size={15} /> Back to Templates</button><strong>{title} <span>✎</span></strong></div> : <div className="searchbar-wrapper"><Search className="search-icon" size={17} /><input className="search-input" type="search" placeholder="Search templates, resumes..." aria-label="Search templates and resumes" /></div>}
    <div className="navbar-right">{editor && <><button className="editor-review-btn" type="button">AI Resume Review ✨</button><button className="editor-preview-btn" type="button">Preview Fullscreen</button><button className="editor-download-btn" type="button">Download PDF ↓</button></>}<button type="button" className="icon-btn" aria-label="Toggle theme" onClick={onToggleTheme}>{theme === 'light' ? <Sun size={19} /> : <Moon size={19} />}</button><button type="button" className="icon-btn notification-btn" aria-label="Notifications"><Bell size={19} /><i /></button><button type="button" className="profile-trigger" aria-label="Account menu"><span className="avatar-circle">I</span><ChevronDown size={15} /></button></div>
  </header>
}
