import React from 'react'
import { Search, ChevronDown, ArrowLeft, FileDown } from 'lucide-react'

export default function Navbar({ title = '', onNavigate, searchTerm = '', onSearchChange = () => {}, onDownloadResume }) {
  const editor = title === 'My Professional Resume'
  return <header className={`head-navbar ${editor ? 'editor-navbar' : ''}`}>
    {editor
      ? <div className="editor-nav-title"><button type="button" onClick={() => onNavigate('templates')}><ArrowLeft size={15} /> Back to Templates</button><strong>{title} <span>✎</span></strong></div>
      : <label className="searchbar-wrapper"><Search className="search-icon" size={17} /><input className="search-input" type="search" placeholder="Search templates..." aria-label="Search templates" value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') onNavigate('templates') }} /></label>}
    <div className="navbar-right">
      {editor && <button type="button" className="editor-nav-download" onClick={onDownloadResume} disabled={!onDownloadResume} aria-label="Download resume PDF"><FileDown size={16} /><span>Download PDF</span></button>}
      <button type="button" className="profile-trigger" aria-label="Open profile" onClick={() => onNavigate('profile')}><span className="avatar-circle">I</span><ChevronDown size={15} /></button>
    </div>
  </header>
}
