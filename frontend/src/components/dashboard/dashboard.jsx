import React, { useEffect, useState } from 'react'
import NavPanel from './navPanel.jsx'
import DashboardMiddle from './dashboardMid.jsx'
import NavBar from './navbar.jsx'
import AIAssistantPanel from './panels/AIAssistantPanel.jsx'
import ProfilePanel from './panels/ProfilePanel.jsx'
import SettingsPanel from './panels/SettingsPanel.jsx'
import LogoutPanel from './panels/LogoutPanel.jsx'
import TemplatesPanel from './panels/TemplatesPanel.jsx'
import ResumeEditorPanel from './panels/ResumeEditorPanel.jsx'
import YourResumes from './YourResumes.jsx'
import './dashboardPanels.css'

const titles = { dashboard: 'Dashboard', resumes: 'My Resumes', templates: 'Templates', ai: 'AI Assistant', profile: 'Profile', settings: 'Settings', editor: 'My Professional Resume', logout: 'Logout' }

export default function Dashboard() {
  const [activePanel, setActivePanel] = useState('dashboard')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('resumex-theme') || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('resumex-theme', theme)
  }, [theme])
  const navigate = (panel) => { setActivePanel(panel); if (panel !== 'editor') setSelectedTemplate(null) }
  const chooseTemplate = (template) => { setSelectedTemplate(template); setActivePanel('editor') }
  const content = {
    dashboard: <DashboardMiddle onCreateResume={() => setActivePanel('templates')} onViewTemplates={() => setActivePanel('templates')} onTryAssistant={() => setActivePanel('ai')} />,
    resumes: <YourResumes onCreateResume={() => setActivePanel('templates')} onViewAll={() => {}} onEdit={() => setActivePanel('editor')} />,
    templates: <TemplatesPanel onSelect={chooseTemplate} onBack={() => setActivePanel('dashboard')} />,
    ai: <AIAssistantPanel />,
    profile: <ProfilePanel />,
    settings: <SettingsPanel />,
    editor: <ResumeEditorPanel template={selectedTemplate} onBack={() => setActivePanel('templates')} />,
    logout: <LogoutPanel />,
  }[activePanel]

  return <div className={`dashboard dashboard-view-${activePanel}`}>
    <div className="navPanel-container"><NavPanel activePanel={activePanel === 'editor' ? 'templates' : activePanel} onNavigate={navigate} /></div>
    <NavBar title={titles[activePanel]} onNavigate={navigate} theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    <div className="mid-content-container"><div className="dashboard-active-content">{content}</div></div>
  </div>
}
