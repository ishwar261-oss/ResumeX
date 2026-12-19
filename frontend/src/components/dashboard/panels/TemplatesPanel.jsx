import React, { useMemo, useState } from 'react'
import { ArrowLeft, Eye, Search, X } from 'lucide-react'
import ResumeDocument from '../../resume/ResumeDocument.jsx'
import { createTemplatePreviewData, resumeTemplates } from '../../resume/resumeTemplates.js'
import './TemplatesPanel.css'
import './TemplateGallery.css'

const categories = ['All', 'Professional', 'Minimalist', 'Creative']

function getDefaultTemplateId() {
  const saved = localStorage.getItem('resumex-editor-settings')
  if (!saved) return 'editorial'
  try {
    const preference = JSON.parse(saved).template
    return resumeTemplates.some((template) => template.id === preference) ? preference : 'editorial'
  } catch (error) {
    console.error('Unable to read the default resume template.', error)
    return 'editorial'
  }
}

export default function TemplatesPanel({ onSelect, onBack, initialSearch = '' }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState(initialSearch)
  const [previewTemplate, setPreviewTemplate] = useState(null)
  const [defaultTemplateId] = useState(getDefaultTemplateId)
  const filtered = useMemo(() => resumeTemplates
    .filter((item) => (category === 'All' || item.category === category) &&
      `${item.name} ${item.description} ${item.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase()))
    .sort((first, second) => Number(second.id === defaultTemplateId) - Number(first.id === defaultTemplateId)),
  [category, search, defaultTemplateId])

  const chooseTemplate = (template) => {
    setPreviewTemplate(null)
    onSelect(template)
  }

  return <section className="templates-page">
    <button className="back-to-dashboard" type="button" onClick={onBack}><ArrowLeft size={16} /> Back to Dashboard</button>
    <h1>Choose a Template to Start</h1>
    <p className="templates-intro">Preview one of four distinctive layouts, then choose a template to personalize.</p>
    <div className="template-toolbar">
      <div className="template-filters" aria-label="Filter templates">
        {categories.map((item) => <button type="button" key={item} className={category === item ? 'selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}{item === 'All' ? ` (${resumeTemplates.length})` : ''}</button>)}
      </div>
      <label className="template-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search layouts..." aria-label="Search layouts" /></label>
    </div>
    <div className="template-grid">
      {filtered.map((template) => (
        <article className="template-card" key={template.id}>
          <div className={`template-thumb template-thumb-${template.id}`} aria-label={`${template.name} preview`}>
            <div className="template-thumb-scale">
              <ResumeDocument template={template} resume={createTemplatePreviewData(template.id)} />
            </div>
          </div>
          <div className="template-card-info">
            <h2>{template.name}</h2>
            {template.id === defaultTemplateId && <span className="template-default-label">Preferred</span>}
            <div className="template-tags">{template.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <p>{template.description}</p>
            <div className="template-actions">
              <button className="select-template" type="button" onClick={() => chooseTemplate(template)}>Use This Template</button>
              <button className="preview-template" type="button" onClick={() => setPreviewTemplate(template)}><Eye size={14} /> Preview</button>
            </div>
          </div>
        </article>
      ))}
    </div>
    {filtered.length === 0 && <p className="no-templates">No templates match your search.</p>}
    {previewTemplate && (
      <div className="template-preview-overlay" role="presentation" onMouseDown={(event) => {
        if (event.target === event.currentTarget) setPreviewTemplate(null)
      }}>
        <section className="template-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="template-preview-title">
          <header><div><h2 id="template-preview-title">{previewTemplate.name}</h2><p>{previewTemplate.description}</p></div><button type="button" aria-label="Close preview" onClick={() => setPreviewTemplate(null)}><X size={20} /></button></header>
          <div className="template-preview-document"><ResumeDocument template={previewTemplate} resume={createTemplatePreviewData(previewTemplate.id)} /></div>
          <footer><button className="preview-template" type="button" onClick={() => setPreviewTemplate(null)}>Back to Templates</button><button className="select-template" type="button" onClick={() => chooseTemplate(previewTemplate)}>Use This Template</button></footer>
        </section>
      </div>
    )}
  </section>
}
