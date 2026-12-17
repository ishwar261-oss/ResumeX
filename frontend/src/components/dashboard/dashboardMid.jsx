import React from 'react'
import { ArrowRight, Plus, Sparkles, WandSparkles, Lightbulb, ChartNoAxesColumn, FileText } from 'lucide-react'
import YourResumes from './YourResumes.jsx'

const DashboardMiddle = ({ onCreateResume }) => (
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

    <YourResumes />

    <section className="dashboard-recommendations">
      <div className="dashboard-section-heading">
        <div><Sparkles size={20} /><div><h2>Recommended for you</h2><p>Tools to help you build a stronger resume</p></div></div>
      </div>
      <div className="recommendation-list">
        <div><WandSparkles size={17} /><span>Enhance descriptions with AI Assist</span><ArrowRight size={16} /></div>
        <div><Lightbulb size={17} /><span>Get personalized skill suggestions</span><ArrowRight size={16} /></div>
        <div><ChartNoAxesColumn size={17} /><span>Analyze your job match</span><ArrowRight size={16} /></div>
      </div>
    </section>
  </main>
)

export default DashboardMiddle
