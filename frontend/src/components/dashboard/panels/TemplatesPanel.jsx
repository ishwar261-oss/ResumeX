import React, { useMemo, useState } from 'react'
import { ArrowLeft, Search } from 'lucide-react'
import './TemplatesPanel.css'

const templates = [
  { id: 'classic', name: 'Classic Professional', tags: ['Popular', '1-Page'], category: 'Professional', description: 'Clean, traditional layout. Ideal for entry-level students and business roles.' },
  { id: 'modern', name: 'Modern Minimalist', tags: ['Beginner Favorite', 'With Photo'], category: 'Minimalist', description: 'Balanced, stylish two-column structure with high readability.' },
  { id: 'creative', name: 'Creative Entry-Level', tags: ['Fresh Grad', 'With Photo'], category: 'Creative', description: 'Contemporary, expressive design highlighting projects and internships.' },
  { id: 'executive', name: 'Executive Simple', tags: ['ATS Friendly'], category: 'Professional', description: 'Standard professional format suited for corporate and formal industries.' },
]
const categories = ['All', 'Professional', 'Minimalist', 'Creative']

export default function TemplatesPanel({ onSelect, onBack }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => templates.filter((item) => (category === 'All' || item.category === category) && item.name.toLowerCase().includes(search.toLowerCase())), [category, search])
  return <section className="templates-page">
    <button className="back-to-dashboard" type="button" onClick={onBack}><ArrowLeft size={16} /> Back to Dashboard</button>
    <h1>Choose a Template to Start</h1><p className="templates-intro">Select one of our 4 beginner-friendly starter layouts. You can switch anytime without losing data.</p>
    <div className="template-toolbar"><div className="template-filters">{categories.map((item) => <button type="button" key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}{item === 'All' ? ' (4)' : ''}</button>)}</div><div className="template-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search layouts..." aria-label="Search layouts" /></div></div>
    <div className="template-grid">{filtered.map((template, index) => <article className="template-card" key={template.id}>
      <div className={`template-thumb template-thumb-${index}`}><div className="thumb-header"/><div className="thumb-columns"><div><b/><i/><i/><i/><b/><i/><i/><i/></div><div><b/><i/><i/><i/><b/><i/><i/></div></div></div>
      <div className="template-card-info"><h2>{template.name}</h2><div className="template-tags">{template.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><p>{template.description}</p><div className="template-actions"><button className="select-template" type="button" onClick={() => onSelect(template)}>Select Template</button><button className="preview-template" type="button" onClick={() => onSelect(template)}>Preview</button></div></div>
    </article>)}</div>
    {filtered.length === 0 && <p className="no-templates">No templates match your search.</p>}
  </section>
}
