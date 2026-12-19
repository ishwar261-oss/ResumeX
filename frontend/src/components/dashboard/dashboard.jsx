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

export default function Dashboard({ onLogout, userId }) {
  const [activePanel, setActivePanel] = useState('dashboard')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('resumex-theme') || 'light')
  const [templateSearch, setTemplateSearch] = useState('')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('resumex-theme', theme)
  }, [theme])
  const navigate = (panel) => { setActivePanel(panel) }
  const chooseTemplate = (template) => { setSelectedTemplate(template); setActivePanel('editor') }
  const content = {
    dashboard: <DashboardMiddle onCreateResume={() => setActivePanel('templates')} onViewTemplates={() => setActivePanel('templates')} onTryAssistant={() => setActivePanel('ai')} />,
    resumes: <YourResumes onCreateResume={() => setActivePanel('templates')} />,
    templates: <TemplatesPanel key={templateSearch} initialSearch={templateSearch} onSelect={chooseTemplate} onBack={() => setActivePanel('dashboard')} />,
    ai: <AIAssistantPanel />,
    profile: <ProfilePanel />,
    settings: <SettingsPanel />,
    editor: <ResumeEditorPanel key={`${userId}-${selectedTemplate?.id}`} template={selectedTemplate} userId={userId} />,
    logout: <LogoutPanel onCancel={() => setActivePanel('dashboard')} onConfirm={onLogout} />,
  }[activePanel]

  return <div className={`dashboard dashboard-view-${activePanel}`}>
    <div className="navPanel-container"><NavPanel activePanel={activePanel === 'editor' ? 'templates' : activePanel} onNavigate={navigate} /></div>
    <NavBar title={titles[activePanel]} onNavigate={navigate} theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} searchTerm={templateSearch} onSearchChange={setTemplateSearch} />
    <div className="mid-content-container"><div className="dashboard-active-content">{content}</div></div>
  </div>
}
