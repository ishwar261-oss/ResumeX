import React, { useEffect, useState } from 'react'
import { FileText, Pencil, Plus, Trash2 } from 'lucide-react'
import { API_BASE_URL } from '../../config.js'
import './YourResumes.css'

export default function YourResumes({ accessToken, onCreateResume = () => {}, onEditResume = () => {} }) {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch(`${API_BASE_URL}/api/resumes`, { headers: { Authorization: `Bearer ${accessToken}` } })
      .then(async response => {
        if (!response.ok) throw new Error('Could not load your resumes.')
        return response.json()
      })
      .then(items => { if (!cancelled) setResumes(items) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [accessToken])

  const deleteResume = async (resume) => {
    if (!window.confirm(`Delete “${resume.title}”?`)) return
    const response = await fetch(`${API_BASE_URL}/api/resumes/${resume.id}`, {
      method: 'DELETE', headers: { Authorization: `Bearer ${accessToken}` },
    })
    if (response.ok) setResumes(current => current.filter(item => item.id !== resume.id))
    else setError('Could not delete this resume.')
  }

  return (
    <section className="your-resumes" id="my-resumes">
      <div className="dashboard-section-heading resumes-heading">
        <div><div><h2>Your Resumes</h2><p>Your saved resumes appear here.</p></div></div>
        <button className="welcome-cta" type="button" onClick={onCreateResume}><Plus size={16} /> Create New Resume</button>
      </div>
      {loading && <p role="status">Loading resumes…</p>}
      {error && <p className="login-error" role="alert">{error}</p>}
      {!loading && !error && resumes.length === 0 && <div className="resume-empty-state">
        <div className="resume-empty-icon"><FileText size={28} /></div>
        <h3>Create your first resume</h3>
        <p>Choose a design, add your experience, and build a resume that feels like you.</p>
        <button className="welcome-cta" type="button" onClick={onCreateResume}><Plus size={17} /> Create New Resume</button>
      </div>}
      {resumes.length > 0 && <div className="your-resumes-grid">
        {resumes.map(resume => <article className="your-resume-card" key={resume.id}>
          <div className="resume-preview"><div className="resume-placeholder"><span /><i /><i /><i /><i /></div></div>
          <div className="resume-card-details">
            <div className="resume-card-title"><h3>{resume.title}</h3></div>
            <p><span>{resume.templateId}</span><span>Updated {new Date(resume.updatedAt).toLocaleDateString()}</span></p>
            <div className="resume-card-actions">
              <button type="button" onClick={() => onEditResume(resume)}><Pencil size={13} /> Edit</button>
              <button type="button" onClick={() => deleteResume(resume)} aria-label={`Delete ${resume.title}`}><Trash2 size={13} /> Delete</button>
            </div>
          </div>
        </article>)}
      </div>}
    </section>
  )
}
