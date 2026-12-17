import React from 'react'
import { ArrowRight, Download, Eye, MoreVertical, Pencil, Plus } from 'lucide-react'
import './YourResumes.css'


const resumes = [
  { id: 'professional', title: 'My Professional Resume', template: 'Fapien', pages: '1 Page', image: '' },
  { id: 'developer', title: 'Developer Resume', template: 'English', pages: '1 Page', image: '' },
  { id: 'campus', title: 'Campus Resume', template: 'Bagleno. Yanofits', pages: '1900 Photo', image: '' },
]

function ResumeCard({ resume, onEdit }) {
  return (
    <article className="your-resume-card">
      <div className="resume-preview">
        {resume.image ? <img src={resume.image} alt={`${resume.title} preview`} /> : <div className="resume-placeholder" aria-label="Resume preview placeholder"><span /><i /><i /><i /><i /></div>}
      </div>
      <div className="resume-card-details">
        <div className="resume-card-title"><h3>{resume.title}</h3><button type="button" className="resume-more" aria-label={`More options for ${resume.title}`}><MoreVertical size={18} /></button></div>
        <p><span>{resume.template}</span><span>{resume.pages}</span></p>
        <div className="resume-card-actions">
          <button type="button" onClick={() => onEdit(resume)}><Pencil size={15} /> Edit</button>
          <button type="button" onClick={() => onEdit(resume)}><Eye size={15} /> Preview</button>
          <button className="resume-download" type="button" aria-label={`Download ${resume.title}`}><Download size={17} /></button>
        </div>
      </div>
    </article>
  )
}

export default function YourResumes({ onCreateResume = () => {}, onViewAll = () => {}, onEdit = () => {} }) {
  return (
    <section className="your-resumes" id="my-resumes">
      <div className="dashboard-section-heading resumes-heading">
        <div><div><h2>Your Resumes</h2><p>Manage and edit your resumes</p></div></div>
        <button className="view-all-resumes" type="button" onClick={onViewAll}>View All <ArrowRight size={16} /></button>
      </div>
      <div className="your-resumes-grid">
        {resumes.map((resume) => <ResumeCard key={resume.id} resume={resume} onEdit={onEdit} />)}
        <button className="add-resume-card" type="button" onClick={onCreateResume}><span><Plus size={20} /></span><strong>Create a new resume</strong></button>
      </div>
    </section>
  )
}
