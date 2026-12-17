import React from 'react'
import { LayoutDashboard, FileText, LayoutGrid, Sparkles, UserRound, Settings, LogOut, Crown } from 'lucide-react'
import LogoImg from '../../assets/ResumeXlogo.jpg'

const items = [
  ['dashboard', 'Dashboard', LayoutDashboard], ['resumes', 'My Resumes', FileText],
  ['templates', 'Templates', LayoutGrid], ['ai', 'AI Assistant', Sparkles],
  ['profile', 'Profile', UserRound], ['settings', 'Settings', Settings], ['logout', 'Logout', LogOut],
]

export default function NavPanel({ activePanel, onNavigate }) {
  return <aside className="dash-navpanel">
    <div className="navbar-top"><div className="navbar-brand"><span className="navbar-logo"><img src={LogoImg} alt="" /></span><h1 className="navbar-brand-name"><span>Resume</span><span>X</span></h1></div></div>
    <nav className="navbar-bottom" aria-label="Main navigation">
      {items.map(([id, label, Icon]) => <button key={id} type="button" className={`nav-item ${activePanel === id ? 'active' : ''}`} onClick={() => onNavigate(id)} aria-current={activePanel === id ? 'page' : undefined}>
        <Icon className="nav-icon" size={19} /><span>{label}</span>
      </button>)}
    </nav>
    <div className="sidebar-upgrade"><Crown size={19} /><strong>Upgrade to Pro</strong><p>Unlock premium templates and advanced AI features.</p><button type="button">Go Pro <span>→</span></button></div>
  </aside>
}
