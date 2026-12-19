import React from 'react'
import { FileText, Plus } from 'lucide-react'
import './YourResumes.css'

export default function YourResumes({ onCreateResume = () => {} }) {
  return (
    <section className="your-resumes" id="my-resumes">
      <div className="dashboard-section-heading resumes-heading">
        <div>
          <div>
            <h2>Your Resumes</h2>
            <p>Your saved resumes will appear here.</p>
          </div>
        </div>
      </div>
      <div className="resume-empty-state">
        <div className="resume-empty-icon"><FileText size={28} /></div>
        <h3>Create your first resume</h3>
        <p>Choose a design, add your experience, and build a resume that feels like you.</p>
        <button className="welcome-cta" type="button" onClick={onCreateResume}><Plus size={17} /> Create New Resume</button>
      </div>
    </section>
  )
}
