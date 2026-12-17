import React, { useState } from 'react'
import { ArrowLeft, Plus, Sparkles, Minus } from 'lucide-react'
import './ResumeEditorPanel.css'

const initial = { name: 'Your Name', title: 'Student', email: 'you@example.com', phone: '+1 000 000 0000', location: 'City, Country', linkedin: 'linkedin.com/in/username', summary: 'Motivated student with a strong interest in technology and practical experience through academic and personal projects.', school: 'Your University', degree: 'Your Degree / Major', year: 'Graduation Year', company: 'Company / Project', role: 'Your Role', skills: 'Add your skills here' }
export default function ResumeEditorPanel({ template, onBack }) {
  const [form, setForm] = useState(initial)
  const [zoom, setZoom] = useState(75)
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value })
  return <section className="resume-editor">
    <div className="editor-form-pane"><div className="editor-heading"><h1>Enter Resume Details</h1><p>{template?.name || 'Classic Professional'} template · Your changes appear in the live preview</p></div>
      <div className="editor-tabs">{['Personal Info', 'Summary', 'Education', 'Experience', 'Skills', 'Projects'].map((tab, index) => <a key={tab} className={index === 0 ? 'current' : ''} href={`#editor-${tab.toLowerCase()}`}>{tab}</a>)}</div>
      <div className="editor-sections">
        <section className="editor-section" id="editor-personal info"><h2>1. Personal Information</h2><div className="editor-field-grid">{[['Full Name','name'],['Job Title','title'],['Email Address','email'],['Phone Number','phone'],['Location','location'],['LinkedIn / Website','linkedin']].map(([label,key]) => <label key={key}>{label}<input value={form[key]} onChange={update(key)} /></label>)}</div></section>
        <section className="editor-section" id="editor-summary"><h2>2. Professional Summary <button type="button"><Sparkles size={13}/> AI Assist: Write Summary</button></h2><textarea rows="3" value={form.summary} onChange={update('summary')} /></section>
        <section className="editor-section" id="editor-education"><h2>3. Education <button type="button"><Plus size={14}/> Add Education</button></h2><label>School / university<input value={form.school} onChange={update('school')} /></label><div className="editor-field-grid"><label>Degree / Major<input value={form.degree} onChange={update('degree')} /></label><label>Graduation Year<input value={form.year} onChange={update('year')} /></label></div></section>
        <section className="editor-section" id="editor-experience"><h2>4. Work / Project Experience <button type="button"><Plus size={14}/> Add Experience</button></h2><div className="editor-field-grid"><label>Company / Project<input value={form.company} onChange={update('company')} /></label><label>Role<input value={form.role} onChange={update('role')} /></label></div><button className="add-description" type="button">＋ Add Description</button></section>
        <section className="editor-section" id="editor-skills"><h2>5. Skills <button type="button"><Plus size={14}/> Add Skill</button></h2><label>Skills<input value={form.skills} onChange={update('skills')} /></label></section>
      </div>
    </div>
    <div className="live-preview-pane"><div className="live-preview-toolbar"><strong>Live Preview · A4</strong><div><button type="button" onClick={() => setZoom(Math.max(50, zoom - 10))} aria-label="Zoom out"><Minus size={14}/></button><span>{zoom}%</span><button type="button" onClick={() => setZoom(Math.min(120, zoom + 10))} aria-label="Zoom in"><Plus size={14}/></button></div></div><div className="resume-paper-wrap"><article className="resume-paper" style={{ transform: `scale(${zoom / 100})` }}><h2>{form.name}</h2><p className="paper-role">{form.title}</p><p className="paper-contact">{form.phone} · {form.email} · {form.location} · {form.linkedin}</p><section><h3>PROFESSIONAL SUMMARY</h3><p>{form.summary}</p></section><section><h3>EDUCATION</h3><strong>{form.school}</strong><p>{form.degree} · {form.year}</p></section><section><h3>EXPERIENCE</h3><strong>{form.company}</strong><p>{form.role}</p><ul><li>Built responsive applications using modern web technologies.</li><li>Collaborated on software projects from design through delivery.</li></ul></section><section><h3>PROJECTS</h3><strong>Project Portfolio</strong><p>Designed and developed full stack applications.</p></section><section><h3>SKILLS</h3><p>{form.skills}</p></section></article></div></div>
  </section>
}
