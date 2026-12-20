import React, { useState } from 'react'
import { Search, Sun, Moon, Bell, ChevronDown, ArrowLeft, FileDown } from 'lucide-react'
import './NotificationPopover.css'

export default function Navbar({ title = '', onNavigate, theme = 'light', onToggleTheme, searchTerm = '', onSearchChange = () => {}, onDownloadResume }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const editor = title === 'My Professional Resume'
  return <header className={`head-navbar ${editor ? 'editor-navbar' : ''}`}>
    {editor ? <div className="editor-nav-title"><button type="button" onClick={() => onNavigate('templates')}><ArrowLeft size={15} /> Back to Templates</button><strong>{title} <span>✎</span></strong></div> : <label className="searchbar-wrapper"><Search className="search-icon" size={17} /><input className="search-input" type="search" placeholder="Search templates..." aria-label="Search templates" value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') onNavigate('templates') }} /></label>}
    <div className="navbar-right">{editor && <button type="button" className="editor-nav-download" onClick={onDownloadResume} disabled={!onDownloadResume} aria-label="Download resume PDF"><FileDown size={16} /><span>Download PDF</span></button>}<button type="button" className="icon-btn theme-toggle" aria-label="Theme switching is disabled" title="Theme switching is disabled" onClick={onToggleTheme} disabled>{theme === 'light' ? <Sun size={19} /> : <Moon size={19} />}</button><div className="notification-menu"><button type="button" className="icon-btn notification-btn" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}><Bell size={19} /><i /></button>{notificationsOpen && <div className="notification-popover" role="status"><strong>You’re all caught up</strong><p>New resume updates will appear here.</p></div>}</div><button type="button" className="profile-trigger" aria-label="Open profile" onClick={() => onNavigate('profile')}><span className="avatar-circle">I</span><ChevronDown size={15} /></button></div>
  </header>
}
