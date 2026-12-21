import React from 'react'
import { ArrowRight, Plus, Sparkles, LayoutGrid, FileText } from 'lucide-react'
import YourResumes from './YourResumes.jsx'
import DashboardRight from './dashboardRight.jsx'

const DashboardMiddle = ({ accessToken, onCreateResume, onEditResume, onViewTemplates }) => (
  <main className="dash-middle-content">
    <section className="dashboard-welcome">
      <div className="welcome-copy">
        <span className="welcome-eyebrow">Welcome back, Ishwar! <span aria-hidden="true">👋</span></span>
        <h1>Create Your Professional Resume with <span>ResumeX</span></h1>
        <p>Build, customize and download your resume in minutes.</p>
        <button className="welcome-cta" type="button" onClick={onCreateResume}><Plus size={17} /> Create New Resume</button>
      </div>
      <div className="welcome-art" aria-hidden="true"><FileText size={102} strokeWidth={1.2} /><Sparkles size={28} /></div>
    </section>

    <YourResumes accessToken={accessToken} onCreateResume={onCreateResume} onEditResume={onEditResume} />

    <div className="dashboard-lower-grid"><section className="dashboard-recommendations">
      <div className="dashboard-section-heading">
        <div><Sparkles size={20} /><div><h2>Recommended Templates</h2><p>Choose from our professionally designed templates</p></div></div>
        <button className="view-all-resumes" type="button" onClick={onViewTemplates}>Browse templates <ArrowRight size={15}/></button>
      </div>
      <div className="recommendation-list">
        <button type="button" onClick={onViewTemplates}><LayoutGrid size={17} /><span>Explore minimalist templates</span><ArrowRight size={16} /></button>
        <button type="button" onClick={onViewTemplates}><FileText size={17} /><span>Browse professional resume layouts</span><ArrowRight size={16} /></button>
        <button type="button" onClick={onViewTemplates}><Sparkles size={17} /><span>See all resume designs</span><ArrowRight size={16} /></button>
      </div>
    </section><DashboardRight /></div>
  </main>
)

export default DashboardMiddle
