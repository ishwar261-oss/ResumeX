import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Eye, FileDown, Plus, Trash2, X } from 'lucide-react'
import ResumeDocument from '../../resume/ResumeDocument.jsx'
import { createEmptyResumeData, getTemplate } from '../../resume/resumeTemplates.js'
import './ResumeEditorPanel.css'
import './ResumeEditorWorkflow.css'

const sectionLabels = {
  summary: 'Professional summary',
  experience: 'Work experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  achievements: 'Achievements',
  certifications: 'Certifications',
  languages: 'Languages',
  interests: 'Interests',
}
const listEntryLabels = {
  skills: 'Skill',
  achievements: 'Achievement',
  certifications: 'Certification',
  interests: 'Interest',
}
const blankEntries = {
  experience: () => ({ id: crypto.randomUUID(), title: '', company: '', location: '', startDate: '', endDate: '', description: '' }),
  education: () => ({ id: crypto.randomUUID(), degree: '', institution: '', location: '', startDate: '', endDate: '', description: '' }),
  projects: () => ({ id: crypto.randomUUID(), name: '', description: '', technologies: '', url: '' }),
  languages: () => ({ id: crypto.randomUUID(), name: '', level: '' }),
  achievements: () => '',
  certifications: () => '',
  interests: () => '',
  skills: () => '',
}

function getAutoSavePreference() {
  const saved = localStorage.getItem('resumex-editor-settings')
  if (!saved) return true
  try {
    return JSON.parse(saved).autoSave !== false
  } catch (error) {
    console.error('Unable to read the autosave preference.', error)
    return true
  }
}

function readDraft(storageKey, templateId) {
  const saved = localStorage.getItem(storageKey)
  if (!saved) return createEmptyResumeData(templateId)
  try {
    const parsed = JSON.parse(saved)
    if (parsed && parsed.personal && Array.isArray(parsed.enabledSections)) {
      const emptyDraft = createEmptyResumeData(templateId)
      const availableSections = getTemplate(templateId).sections
      const enabledSections = parsed.enabledSections.filter((section) => availableSections.includes(section))
      const sectionOrder = (Array.isArray(parsed.sectionOrder) ? parsed.sectionOrder : [])
        .filter((section) => availableSections.includes(section))
      const draft = {
        ...emptyDraft,
        ...parsed,
        personal: { ...emptyDraft.personal, ...parsed.personal },
        enabledSections,
        sectionOrder: [...new Set([...sectionOrder, ...availableSections])],
      }
      Object.keys(emptyDraft).filter((key) => Array.isArray(emptyDraft[key])).forEach((section) => {
        if (!availableSections.includes(section)) {
          draft[section] = []
          return
        }
        if (!Array.isArray(parsed[section])) {
          draft[section] = emptyDraft[section]
          return
        }
        draft[section] = [...parsed[section], ...emptyDraft[section].slice(parsed[section].length)]
      })
      return draft
    }
  } catch (error) {
    console.error('Unable to restore the saved resume draft.', error)
  }
  return createEmptyResumeData(templateId)
}

function readPageSize() {
  const saved = localStorage.getItem('resumex-editor-settings')
  if (!saved) return 'A4'
  try {
    return JSON.parse(saved).pageSize === 'Letter' ? 'Letter' : 'A4'
  } catch (error) {
    console.error('Unable to read the PDF page size preference.', error)
    return 'A4'
  }
}

function Field({ label, value, onChange, type = 'text', placeholder = '' }) {
  return <label className="resume-field">{label}<input type={type} value={value || ''} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></label>
}

function TextAreaField({ label, value, onChange, rows = 3 }) {
  return <label className="resume-field resume-field-wide">{label}<textarea rows={rows} value={value || ''} onChange={(event) => onChange(event.target.value)} /></label>
}

function EntryActions({ onRemove }) {
  return <button className="resume-entry-remove" type="button" onClick={onRemove} aria-label="Remove entry"><Trash2 size={14} /> Remove</button>
}

export default function ResumeEditorPanel({ template, userId }) {
  const selectedTemplate = useMemo(() => getTemplate(template?.id), [template?.id])
  const storageKey = `resumex-resume-draft-v2:${userId || 'guest'}:${selectedTemplate.id}`
  const pageSize = useMemo(() => readPageSize(), [])
  const pageWidth = pageSize === 'Letter' ? 612 : 595
  const defaultPageHeight = pageSize === 'Letter' ? 792 : 842
  const [resume, setResume] = useState(() => readDraft(storageKey, selectedTemplate.id))
  const [notice, setNotice] = useState('')
  const [zoom, setZoom] = useState(0.58)
  const [fullPreview, setFullPreview] = useState(false)
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [previewHeight, setPreviewHeight] = useState(defaultPageHeight)
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(getAutoSavePreference)
  const documentRef = useRef(null)
  const fileInputRef = useRef(null)
  const sections = resume.enabledSections || selectedTemplate.sections
  const orderedSections = (resume.sectionOrder || sections).filter((section) => sections.includes(section))

  useEffect(() => {
    const handleSettingsUpdate = (event) => {
      setAutoSaveEnabled(event.detail.autoSave !== false)
    }
    window.addEventListener('resumex-settings-updated', handleSettingsUpdate)
    return () => window.removeEventListener('resumex-settings-updated', handleSettingsUpdate)
  }, [])

  useEffect(() => {
    if (!autoSaveEnabled) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(resume))
    } catch (error) {
      console.error('Unable to autosave the resume draft.', error)
    }
  }, [autoSaveEnabled, storageKey, resume])

  useEffect(() => {
    const element = documentRef.current
    if (!element) return undefined
    const updateHeight = () => setPreviewHeight(element.scrollHeight)
    const observer = new ResizeObserver(updateHeight)
    observer.observe(element)
    return () => observer.disconnect()
  }, [selectedTemplate.id])

  const updatePersonal = (key, value) => {
    setResume((current) => ({ ...current, personal: { ...current.personal, [key]: value } }))
  }

  const updateField = (section, id, key, value) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].map((entry) => entry.id === id ? { ...entry, [key]: value } : entry),
    }))
  }

  const updateListItem = (section, index, value) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].map((entry, entryIndex) => entryIndex === index ? value : entry),
    }))
  }

  const addEntry = (section) => {
    setResume((current) => ({ ...current, [section]: [...current[section], blankEntries[section]()] }))
  }

  const removeEntry = (section, idOrIndex) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].filter((entry, index) => section === 'skills' || section === 'achievements' || section === 'certifications' || section === 'interests'
        ? index !== idOrIndex
        : entry.id !== idOrIndex),
    }))
  }

  const enableSection = (section) => {
    if (sections.includes(section) || !selectedTemplate.sections.includes(section)) return
    setResume((current) => ({
      ...current,
      enabledSections: [...current.enabledSections, section],
      sectionOrder: current.sectionOrder.includes(section) ? current.sectionOrder : [...current.sectionOrder, section],
    }))
  }

  const disableSection = (section) => {
    setResume((current) => ({ ...current, enabledSections: current.enabledSections.filter((item) => item !== section) }))
  }

  const moveSection = (section, direction) => {
    setResume((current) => {
        const currentIndex = current.sectionOrder.indexOf(section)
        const visibleOrder = current.sectionOrder.filter((item) => current.enabledSections.includes(item))
        const visibleIndex = visibleOrder.indexOf(section)
        const targetSection = visibleOrder[visibleIndex + direction]
        if (!targetSection) return current
        const targetIndex = current.sectionOrder.indexOf(targetSection)
        const sectionOrder = [...current.sectionOrder]
      ;[sectionOrder[currentIndex], sectionOrder[targetIndex]] = [sectionOrder[targetIndex], sectionOrder[currentIndex]]
      return { ...current, sectionOrder }
    })
  }

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 1.5 * 1024 * 1024) {
      setNotice('Choose an image smaller than 1.5 MB.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => updatePersonal('photo', String(reader.result))
    reader.onerror = () => setNotice('The selected photo could not be loaded.')
    reader.readAsDataURL(file)
  }

  const downloadPdf = async () => {
    if (!resume.personal.name.trim()) {
      setNotice('Add your name before downloading your resume.')
      return
    }
    if (!documentRef.current) {
      setNotice('The resume preview is not ready yet. Try again in a moment.')
      return
    }
    setNotice('Preparing your PDF…')
    const filename = `${resume.personal.name.trim().replace(/[^\w-]+/g, '-')}-resume.pdf`
    try {
      const { default: html2pdf } = await import('html2pdf.js')
      const exportDocument = documentRef.current.cloneNode(true)
      exportDocument.querySelectorAll('.resume-guidance-photo').forEach((element) => element.remove())
      exportDocument.querySelectorAll('.resume-guidance').forEach((element) => element.remove())
      exportDocument.querySelectorAll('.resume-contact-list').forEach((list) => {
        if (list.textContent.trim()) return
        const heading = list.previousElementSibling
        if (heading?.tagName === 'H2') heading.remove()
        list.remove()
      })
      exportDocument.querySelectorAll('li, p, h1, h2, h3, strong, span').forEach((element) => {
        if (!element.textContent.trim() && !element.children.length) element.remove()
      })
      exportDocument.querySelectorAll('.resume-document-section').forEach((section) => {
        if (![...section.children].some((child) => child.tagName !== 'H2' && child.textContent.trim())) section.remove()
      })
      await html2pdf().set({
        margin: 0,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, scrollY: 0, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'pt', format: pageSize === 'Letter' ? 'letter' : 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] },
      }).from(exportDocument).save()
      setNotice('Your PDF has been downloaded.')
    } catch (error) {
      console.error('Unable to create the resume PDF.', error)
      setNotice('PDF export failed. Please try again.')
    }
  }

  const clearDraft = () => {
    const freshResume = createEmptyResumeData(selectedTemplate.id)
    try {
      localStorage.setItem(storageKey, JSON.stringify(freshResume))
    } catch (error) {
      console.error('Unable to save the reset resume draft.', error)
      setNotice('The reset draft could not be saved in this browser.')
      return
    }
    setResume(freshResume)
    setShowClearConfirm(false)
    setNotice('All resume details were cleared.')
  }

  const saveDraft = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(resume))
      setNotice('Resume draft saved in this browser.')
    } catch (error) {
      console.error('Unable to save the resume draft.', error)
      setNotice('Resume draft could not be saved in this browser.')
    }
  }

  const renderStringList = (section) => (
    <div className="resume-list-fields">
      {resume[section].length === 0 && <p className="resume-empty-hint">No {sectionLabels[section].toLowerCase()} added yet.</p>}
      {resume[section].map((item, index) => (
        <div className="resume-list-field" key={`${section}-${index}`}>
          <label className="resume-field">{listEntryLabels[section]} {index + 1}<input aria-label={`${listEntryLabels[section]} ${index + 1}`} value={item} onChange={(event) => updateListItem(section, index, event.target.value)} /></label>
          <EntryActions onRemove={() => removeEntry(section, index)} />
        </div>
      ))}
      <button className="resume-add-entry" type="button" onClick={() => addEntry(section)}><Plus size={14} /> Add {resume[section].length ? 'another ' : ''}{listEntryLabels[section].toLowerCase()}</button>
    </div>
  )

  const renderRepeatableSection = (section) => (
    <section className="editor-section" id={`editor-${section}`} key={section}>
      <div className="editor-section-heading">
        <h2>{sectionLabels[section]}{['experience', 'education', 'projects', 'languages'].includes(section) ? ` (${resume[section].length})` : ''}</h2>
        <div className="editor-section-actions">
          <button type="button" onClick={() => moveSection(section, -1)} aria-label={`Move ${sectionLabels[section]} up`}><ArrowUp size={14} /></button>
          <button type="button" onClick={() => moveSection(section, 1)} aria-label={`Move ${sectionLabels[section]} down`}><ArrowDown size={14} /></button>
          <button className="remove-section" type="button" onClick={() => disableSection(section)} aria-label={`Hide ${sectionLabels[section]} section`}><X size={14} /> Hide section</button>
        </div>
      </div>
      {section === 'summary' && <TextAreaField label="Your professional summary" value={resume.summary} onChange={(value) => setResume((current) => ({ ...current, summary: value }))} rows={4} />}
      {section === 'experience' && <div className="resume-repeat-list">{resume.experience.length === 0 && <p className="resume-empty-hint">No work experience yet. Add a role, internship, or other relevant experience.</p>}{resume.experience.map((entry, index) => <div className="resume-repeat-entry" key={entry.id}>
        <h3 className="resume-entry-form-title">Experience {index + 1}</h3>
        <EntryActions onRemove={() => removeEntry(section, entry.id)} />
        <div className="editor-field-grid">
          <Field label="Job title" value={entry.title} onChange={(value) => updateField(section, entry.id, 'title', value)} />
          <Field label="Company" value={entry.company} onChange={(value) => updateField(section, entry.id, 'company', value)} />
          <Field label="Location" value={entry.location} onChange={(value) => updateField(section, entry.id, 'location', value)} />
          <Field label="Start date" value={entry.startDate} onChange={(value) => updateField(section, entry.id, 'startDate', value)} />
          <Field label="End date" value={entry.endDate} onChange={(value) => updateField(section, entry.id, 'endDate', value)} />
          <TextAreaField label="Responsibilities and achievements" value={entry.description} onChange={(value) => updateField(section, entry.id, 'description', value)} />
        </div>
      </div>)}<button className="resume-add-entry" type="button" onClick={() => addEntry(section)}><Plus size={14} /> Add {resume.experience.length ? 'another ' : ''}experience</button></div>}
      {section === 'education' && <div className="resume-repeat-list">{resume.education.length === 0 && <p className="resume-empty-hint">No education added yet. Add a school, course, or qualification.</p>}{resume.education.map((entry, index) => <div className="resume-repeat-entry" key={entry.id}>
        <h3 className="resume-entry-form-title">Education {index + 1}</h3>
        <EntryActions onRemove={() => removeEntry(section, entry.id)} />
        <div className="editor-field-grid">
          <Field label="Degree" value={entry.degree} onChange={(value) => updateField(section, entry.id, 'degree', value)} />
          <Field label="Institution" value={entry.institution} onChange={(value) => updateField(section, entry.id, 'institution', value)} />
          <Field label="Location" value={entry.location} onChange={(value) => updateField(section, entry.id, 'location', value)} />
          <Field label="Start year" value={entry.startDate} onChange={(value) => updateField(section, entry.id, 'startDate', value)} />
          <Field label="End year" value={entry.endDate} onChange={(value) => updateField(section, entry.id, 'endDate', value)} />
          <TextAreaField label="Additional information" value={entry.description} onChange={(value) => updateField(section, entry.id, 'description', value)} />
        </div>
      </div>)}<button className="resume-add-entry" type="button" onClick={() => addEntry(section)}><Plus size={14} /> Add {resume.education.length ? 'another ' : ''}education</button></div>}
      {section === 'projects' && <div className="resume-repeat-list">{resume.projects.length === 0 && <p className="resume-empty-hint">No projects added yet. Add a project to show what you’ve built.</p>}{resume.projects.map((entry, index) => <div className="resume-repeat-entry" key={entry.id}>
        <h3 className="resume-entry-form-title">Project {index + 1}</h3>
        <EntryActions onRemove={() => removeEntry(section, entry.id)} />
        <div className="editor-field-grid">
          <Field label="Project name" value={entry.name} onChange={(value) => updateField(section, entry.id, 'name', value)} />
          <Field label="Technologies" value={entry.technologies} onChange={(value) => updateField(section, entry.id, 'technologies', value)} />
          <Field label="Project URL" value={entry.url} onChange={(value) => updateField(section, entry.id, 'url', value)} />
          <TextAreaField label="Description" value={entry.description} onChange={(value) => updateField(section, entry.id, 'description', value)} />
        </div>
      </div>)}<button className="resume-add-entry" type="button" onClick={() => addEntry(section)}><Plus size={14} /> Add {resume.projects.length ? 'another ' : ''}project</button></div>}
      {section === 'languages' && <div className="resume-repeat-list">{resume.languages.length === 0 && <p className="resume-empty-hint">No languages added yet.</p>}{resume.languages.map((entry, index) => <div className="resume-list-field" key={entry.id}>
        <span className="resume-entry-form-title">Language {index + 1}</span>
        <Field label="Language" value={entry.name} onChange={(value) => updateField(section, entry.id, 'name', value)} />
        <Field label="Proficiency" value={entry.level} onChange={(value) => updateField(section, entry.id, 'level', value)} />
        <EntryActions onRemove={() => removeEntry(section, entry.id)} />
      </div>)}<button className="resume-add-entry" type="button" onClick={() => addEntry(section)}><Plus size={14} /> Add {resume.languages.length ? 'another ' : ''}language</button></div>}
      {['skills', 'achievements', 'certifications', 'interests'].includes(section) && renderStringList(section)}
    </section>
  )

  return <section className="resume-editor">
    <div className="editor-form-pane">
      <div className="editor-heading">
        <div><h1>Build your resume</h1><p>{selectedTemplate.name} · Start with your own details. Your draft saves in this browser.</p></div>
        <div className="editor-toolbar-actions">
          {!autoSaveEnabled && <button type="button" className="editor-preview-action" onClick={saveDraft}>Save Draft</button>}
          <button type="button" className="editor-preview-action" onClick={() => setFullPreview(true)}><Eye size={15} /> Full Preview</button>
          <button type="button" className="editor-download-action" onClick={downloadPdf}><FileDown size={15} /> Download PDF</button>
        </div>
      </div>
      <div className="editor-tabs" aria-label="Resume sections">{orderedSections.map((section) => <a key={section} href={`#editor-${section}`}>{sectionLabels[section]}</a>)}</div>
      <div className="editor-sections">
        <section className="editor-section" id="editor-personal">
          <div className="editor-section-heading"><div><h2>Personal information</h2><p className="editor-section-help">Add your contact details. Only fields you fill in appear on the resume.</p></div></div>
          <div className="editor-field-grid">
            <Field label="Full name" value={resume.personal.name} onChange={(value) => updatePersonal('name', value)} />
            <Field label="Professional title" value={resume.personal.title} onChange={(value) => updatePersonal('title', value)} />
            <Field label="Email" type="email" value={resume.personal.email} onChange={(value) => updatePersonal('email', value)} />
            <Field label="Phone" type="tel" value={resume.personal.phone} onChange={(value) => updatePersonal('phone', value)} />
            <Field label="Location" value={resume.personal.location} onChange={(value) => updatePersonal('location', value)} />
            <Field label="LinkedIn URL" value={resume.personal.linkedin} onChange={(value) => updatePersonal('linkedin', value)} />
            <Field label="Portfolio / website" value={resume.personal.website} onChange={(value) => updatePersonal('website', value)} />
          </div>
          {selectedTemplate.supportsPhoto && <div className="resume-photo-control">
            <div className="resume-photo-preview">{resume.personal.photo ? <img src={resume.personal.photo} alt="Uploaded profile" /> : <span>{resume.personal.name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('') || 'Photo'}</span>}</div>
            <div><strong>Profile photo</strong><p>Optional · JPG or PNG up to 1.5 MB</p><div className="resume-photo-actions"><button className="resume-add-entry" type="button" onClick={() => fileInputRef.current?.click()}><Plus size={14} /> {resume.personal.photo ? 'Replace photo' : 'Add photo'}</button>{resume.personal.photo && <button className="resume-photo-remove" type="button" onClick={() => updatePersonal('photo', '')}><Trash2 size={14} /> Remove photo</button>}</div><input ref={fileInputRef} className="resume-photo-input" type="file" accept="image/*" onChange={handlePhotoChange} /></div>
          </div>}
        </section>
        {orderedSections.map((section) => renderRepeatableSection(section))}
        <section className="editor-section add-resume-section">
          <label htmlFor="add-resume-section">Add a section</label>
          <select id="add-resume-section" value="" onChange={(event) => enableSection(event.target.value)}>
            <option value="" disabled>Choose a section to add…</option>
            {selectedTemplate.sections.filter((section) => !sections.includes(section)).map((section) => <option value={section} key={section}>{sectionLabels[section]}</option>)}
          </select>
          <p className="editor-section-help">Add optional sections, or add multiple entries within a section using its Add button.</p>
          <button className="editor-reset-button" type="button" onClick={() => setShowClearConfirm(true)}>Clear all resume details</button>
        </section>
      </div>
      {notice && <p className="editor-notice" role="status">{notice}</p>}
    </div>
    <div className="live-preview-pane">
      <div className="live-preview-toolbar">
        <strong>Live Preview · {pageSize}</strong>
        <div><button type="button" onClick={() => setZoom(Math.max(0.35, zoom - 0.1))} aria-label="Zoom out">−</button><span>{Math.round(zoom * 100)}%</span><button type="button" onClick={() => setZoom(Math.min(0.8, zoom + 0.1))} aria-label="Zoom in">+</button></div>
      </div>
      <div className="resume-paper-wrap">
        <div className="resume-paper-container" style={{ width: `${pageWidth * zoom}px`, height: `${previewHeight * zoom}px` }}>
          <div className="resume-paper-scale" style={{ width: `${pageWidth}px`, height: `${previewHeight}px`, transform: `scale(${zoom})` }}>
            <ResumeDocument documentRef={documentRef} className="resume-editor-document" template={selectedTemplate} resume={resume} pageSize={pageSize} showGuidance />
          </div>
        </div>
      </div>
    </div>
    {fullPreview && <div className="full-preview-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setFullPreview(false)
    }}>
      <section className="full-preview-dialog" role="dialog" aria-modal="true" aria-label="Full resume preview">
        <header><div><h2>Resume Preview</h2><p>{selectedTemplate.name} · {pageSize} page</p></div><button type="button" onClick={() => setFullPreview(false)} aria-label="Close preview"><X size={19} /></button></header>
        <div className="full-preview-document"><ResumeDocument template={selectedTemplate} resume={resume} pageSize={pageSize} showGuidance /></div>
        <footer><button type="button" className="editor-preview-action" onClick={() => setFullPreview(false)}>Back to editor</button><button type="button" className="editor-download-action" onClick={downloadPdf}><FileDown size={15} /> Download PDF</button></footer>
      </section>
    </div>}
    {showClearConfirm && <div className="resume-confirm-overlay" role="presentation">
      <section className="resume-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="resume-reset-title">
        <h2 id="resume-reset-title">Reset this resume?</h2>
        <p>This permanently clears all the information in this draft. It will not restore example details.</p>
        <div><button type="button" className="editor-preview-action" onClick={() => setShowClearConfirm(false)}>Cancel</button><button type="button" className="editor-download-action" onClick={clearDraft}>Reset draft</button></div>
      </section>
    </div>}
  </section>
}
