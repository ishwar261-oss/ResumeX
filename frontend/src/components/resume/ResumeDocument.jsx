import React from 'react'
import { Globe2, Mail, MapPin, Phone } from 'lucide-react'
import './ResumeDocument.css'

const sectionTitles = {
  summary: 'About Me',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  achievements: 'Accomplishments',
  certifications: 'Certifications',
  languages: 'Languages',
  interests: 'Interests',
}

const entryGuidance = {
  summary: 'Write a short summary of your experience and strengths.',
  experience: {
    title: 'Add your job title',
    company: 'Add the company or organization',
    location: 'Add a location',
    dates: 'Add start and end dates',
    description: 'Describe your responsibilities and achievements.',
  },
  education: {
    degree: 'Add your degree or qualification',
    institution: 'Add your school or institution',
    location: 'Add a location',
    dates: 'Add start and end years',
    description: 'Add relevant coursework, honors, or details.',
  },
  projects: {
    name: 'Add your project name',
    technologies: 'Add tools or technologies used',
    description: 'Describe what you built and your contribution.',
    url: 'Add a project link',
  },
  skills: 'Add a skill',
  achievements: 'Describe an achievement',
  certifications: 'Add a certification',
  languages: {
    name: 'Add a language',
    level: 'Add your proficiency',
  },
  interests: 'Add an interest',
}

function Guidance({ children }) {
  return <span className="resume-guidance">{children}</span>
}

function ContactDetails({ personal, icons = false, showGuidance = false }) {
  const contacts = [
    [Phone, personal.phone, 'Add your phone number'],
    [Mail, personal.email, 'Add your email address'],
    [MapPin, personal.location, 'Add your location'],
    [Globe2, personal.linkedin, 'Add your LinkedIn profile'],
    [Globe2, personal.website, 'Add your portfolio or website'],
  ].filter(([, value]) => value?.trim() || showGuidance)

  return (
    <ul className={`resume-contact-list ${icons ? 'with-icons' : ''}`}>
      {contacts.map(([Icon, value, hint]) => (
        <li key={`${Icon.displayName || Icon.name}-${hint}`}>
          {icons && <Icon aria-hidden="true" size={14} />}
          <span>{value?.trim() || <Guidance>{hint}</Guidance>}</span>
        </li>
      ))}
    </ul>
  )
}

function hasContactDetails(personal) {
  return Boolean(personal.phone?.trim() || personal.email?.trim() || personal.location?.trim() || personal.linkedin?.trim() || personal.website?.trim())
}

function ResumeSection({ id, resume, showGuidance }) {
  const entries = resume[id]
  if (id === 'summary') {
    return resume.summary?.trim()
      ? <p className="resume-summary">{resume.summary}</p>
      : showGuidance && <p className="resume-summary"><Guidance>{entryGuidance.summary}</Guidance></p>
  }
  if (id === 'skills' || id === 'achievements' || id === 'certifications' || id === 'interests') {
    const visibleEntries = entries?.filter((item) => item.trim())
    if (!visibleEntries?.length && !showGuidance) return null
    const values = showGuidance ? entries : visibleEntries
    return id === 'skills' ? (
      <ul className="resume-skills-list">{values.map((item, index) => <li key={`${item}-${index}`}>{item.trim() || <Guidance>{entryGuidance[id]}</Guidance>}</li>)}</ul>
    ) : (
      <ul className="resume-bullet-list">{values.map((item, index) => <li key={`${item}-${index}`}>{item.trim() || <Guidance>{entryGuidance[id]}</Guidance>}</li>)}</ul>
    )
  }
  if (id === 'languages') {
    const visibleEntries = entries?.filter((language) => language.name?.trim())
    if (!visibleEntries?.length && !showGuidance) return null
    const values = showGuidance ? entries : visibleEntries
    return <ul className="resume-bullet-list">{values.map((language) => <li key={language.id}>{language.name || <Guidance>{entryGuidance.languages.name}</Guidance>}{language.level ? ` · ${language.level}` : showGuidance && <> · <Guidance>{entryGuidance.languages.level}</Guidance></>}</li>)}</ul>
  }
  if (id === 'experience' || id === 'education' || id === 'projects') {
    const visibleEntries = entries?.filter((entry) => Object.entries(entry).some(([key, value]) => key !== 'id' && typeof value === 'string' && value.trim()))
    if (!visibleEntries?.length && !showGuidance) return null
    const values = showGuidance ? entries : visibleEntries
    const fields = entryGuidance[id]
    return (
      <div className="resume-entry-list">
        {values.map((entry) => {
          const headingKey = id === 'experience' ? 'title' : id === 'education' ? 'degree' : 'name'
          const organizationKey = id === 'experience' ? 'company' : id === 'education' ? 'institution' : 'technologies'
          const heading = entry[headingKey]
          const organization = entry[organizationKey]
          const period = [entry.startDate, entry.endDate].filter(Boolean).join(' – ')
          return (
            <article className="resume-entry" key={entry.id}>
              <div className="resume-entry-heading">
                <strong>{heading || (showGuidance && <Guidance>{fields[headingKey]}</Guidance>)}</strong>
                {period ? <span>{period}</span> : showGuidance && <span><Guidance>{fields.dates}</Guidance></span>}
              </div>
              {(organization || showGuidance) && <p className="resume-entry-org">{organization || <Guidance>{fields[organizationKey]}</Guidance>}</p>}
              {(entry.location || showGuidance && fields.location) && <p className="resume-entry-location">{entry.location || <Guidance>{fields.location}</Guidance>}</p>}
              {(entry.description || showGuidance) && <p className="resume-entry-description">{entry.description || <Guidance>{fields.description}</Guidance>}</p>}
              {(entry.url || showGuidance && fields.url) && <p className="resume-entry-url">{entry.url || <Guidance>{fields.url}</Guidance>}</p>}
            </article>
          )
        })}
      </div>
    )
  }
  return null
}

function ResumeSections({ sections, resume, showGuidance = false }) {
  return sections.map((id) => {
    if (id.startsWith('custom-')) {
      const section = resume.customSections?.find((item) => item.id === id)
      const entries = section?.entries?.filter((entry) => entry.content?.trim()) || []
      if (!section || !entries.length) return null
      return (
        <section className="resume-document-section resume-custom-section" key={section.id}>
          <h2>{section.title}</h2>
          <ul className="resume-bullet-list">
            {entries.map((entry) => <li key={entry.id}>{entry.content}</li>)}
          </ul>
        </section>
      )
    }

    const values = resume[id]
    const hasContent = id === 'summary'
      ? Boolean(resume.summary?.trim())
      : id === 'languages'
        ? Boolean(values?.some((entry) => entry.name?.trim()))
        : ['skills', 'achievements', 'certifications', 'interests'].includes(id)
          ? Boolean(values?.some((entry) => entry.trim()))
          : Boolean(values?.some((entry) => Object.entries(entry).some(([key, value]) => key !== 'id' && typeof value === 'string' && value.trim())))
    if (!hasContent && !showGuidance) return null
    return (
      <section className={`resume-document-section section-${id}`} key={id}>
        <h2>{sectionTitles[id]}</h2>
        <ResumeSection id={id} resume={resume} showGuidance={showGuidance} />
      </section>
    )
  })
}

function Photo({ personal, fallback = 'initials', showGuidance = false }) {
  if (personal.photo) return <img className="resume-photo" src={personal.photo} alt={personal.name?.trim() ? `${personal.name} profile` : 'Profile photo'} />
  if (!personal.name?.trim()) {
    return showGuidance ? <div className={`resume-photo resume-guidance-photo ${fallback}`}><Guidance>Add a profile photo</Guidance></div> : null
  }
  return <div className={`resume-photo resume-photo-fallback ${fallback}`} aria-label="Profile photo placeholder">
    {personal.name?.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('') || 'RX'}
  </div>
}

export default function ResumeDocument({ template, resume, className = '', style, documentRef, pageSize = 'A4', showGuidance = false, multiPage = false }) {
  const personal = resume.personal
  const pageClass = pageSize === 'Letter' ? 'resume-page-letter' : ''
  const enabled = resume.enabledSections || template.sections
  const order = resume.sectionOrder || template.sections
  const sections = order.filter((section) => enabled.includes(section))
  const inLayoutOrder = (ids) => sections.filter((id) => ids.includes(id))

  if (template.id === 'editorial') {
    const layoutSections = ['experience', 'achievements', 'education', 'skills']
    return (
      <article ref={documentRef} className={`resume-document resume-template-editorial ${pageClass} ${className}`} style={style}>
        <header className="editorial-header">
          <div>{personal.name?.trim() ? <h1>{personal.name}</h1> : showGuidance && <h1><Guidance>Add your full name</Guidance></h1>}{personal.title?.trim() ? <p>{personal.title}</p> : showGuidance && <p><Guidance>Add your professional title</Guidance></p>}</div>
          <ContactDetails personal={personal} icons showGuidance={showGuidance} />
        </header>
        <div className="editorial-columns">
          {multiPage
            ? <ResumeSections sections={sections} resume={resume} showGuidance={showGuidance} />
            : <>
                <div><ResumeSections sections={inLayoutOrder(['experience', 'achievements'])} resume={resume} showGuidance={showGuidance} /></div>
                <div><ResumeSections sections={inLayoutOrder(['education', 'skills'])} resume={resume} showGuidance={showGuidance} /></div>
              </>}
        </div>
        {!multiPage && <div className="editorial-extra-sections"><ResumeSections sections={sections.filter((id) => !layoutSections.includes(id))} resume={resume} showGuidance={showGuidance} /></div>}
      </article>
    )
  }

  if (template.id === 'bold') {
    const layoutSections = ['summary', 'skills', 'interests', 'experience', 'education', 'projects']
    return (
      <article ref={documentRef} className={`resume-document resume-template-bold ${pageClass} ${className}`} style={style}>
        <header className="bold-header">
          <div className="bold-photo-panel"><Photo personal={personal} fallback="bold-initials" showGuidance={showGuidance} />{personal.title?.trim() ? <h2>{personal.title}</h2> : showGuidance && <h2><Guidance>Add your professional title</Guidance></h2>}</div>
          <div className="bold-intro">{personal.name?.trim() ? <><p className="bold-greeting">Hi, I’m</p><h1>{personal.name}</h1></> : showGuidance && <><p className="bold-greeting"><Guidance>Add your name to complete this introduction</Guidance></p><h1><Guidance>Your name</Guidance></h1></>}{!multiPage && <ResumeSections sections={inLayoutOrder(['summary'])} resume={resume} showGuidance={showGuidance} />}</div>
        </header>
        <div className="bold-columns">
          {multiPage
            ? <>
                {(hasContactDetails(personal) || showGuidance) && <aside><h2>Contact</h2><ContactDetails personal={personal} icons showGuidance={showGuidance} /></aside>}
                <ResumeSections sections={sections} resume={resume} showGuidance={showGuidance} />
              </>
            : <>
                <aside>{(hasContactDetails(personal) || showGuidance) && <><h2>Contact</h2><ContactDetails personal={personal} icons showGuidance={showGuidance} /></>}<ResumeSections sections={inLayoutOrder(['skills', 'interests'])} resume={resume} showGuidance={showGuidance} /></aside>
                <div><ResumeSections sections={inLayoutOrder(['experience', 'education', 'projects'])} resume={resume} showGuidance={showGuidance} /></div>
              </>}
        </div>
        {!multiPage && <div className="bold-extra-sections"><ResumeSections sections={sections.filter((id) => !layoutSections.includes(id))} resume={resume} showGuidance={showGuidance} /></div>}
      </article>
    )
  }

  if (template.id === 'wave') {
    const layoutSections = ['summary', 'skills', 'languages', 'interests', 'education', 'experience', 'projects']
    return (
      <article ref={documentRef} className={`resume-document resume-template-wave ${pageClass} ${className}`} style={style}>
        <header className="wave-header">
          <div>{personal.name?.trim() ? <h1>{personal.name}</h1> : showGuidance && <h1><Guidance>Add your full name</Guidance></h1>}{personal.title?.trim() ? <p>{personal.title}</p> : showGuidance && <p><Guidance>Add your professional title</Guidance></p>}</div>
          <Photo personal={personal} fallback="wave-initials" showGuidance={showGuidance} />
        </header>
        <div className="wave-columns">
          {multiPage
            ? <>
                {(hasContactDetails(personal) || showGuidance) && <aside><h2 className="resume-contact-title">Contact</h2><ContactDetails personal={personal} icons showGuidance={showGuidance} /></aside>}
                <div><ResumeSections sections={sections} resume={resume} showGuidance={showGuidance} /></div>
              </>
            : <>
                <aside><ResumeSections sections={inLayoutOrder(['summary'])} resume={resume} showGuidance={showGuidance} />{(hasContactDetails(personal) || showGuidance) && <><h2 className="resume-contact-title">Contact</h2><ContactDetails personal={personal} icons showGuidance={showGuidance} /></>}<ResumeSections sections={inLayoutOrder(['skills', 'languages', 'interests'])} resume={resume} showGuidance={showGuidance} /></aside>
                <div><ResumeSections sections={inLayoutOrder(['education', 'experience', 'projects'])} resume={resume} showGuidance={showGuidance} /></div>
              </>}
        </div>
        {!multiPage && <div className="wave-extra-sections"><ResumeSections sections={sections.filter((id) => !layoutSections.includes(id))} resume={resume} showGuidance={showGuidance} /></div>}
      </article>
    )
  }

  return (
    <article ref={documentRef} className={`resume-document resume-template-minimal ${pageClass} ${className}`} style={style}>
      <header className="minimal-header">
        {personal.name?.trim() ? <h1>{personal.name}</h1> : showGuidance && <h1><Guidance>Add your full name</Guidance></h1>}{personal.title?.trim() ? <p>{personal.title}</p> : showGuidance && <p><Guidance>Add your professional title</Guidance></p>}
        <ContactDetails personal={personal} icons showGuidance={showGuidance} />
      </header>
      <ResumeSections sections={sections} resume={resume} showGuidance={showGuidance} />
    </article>
  )
}
