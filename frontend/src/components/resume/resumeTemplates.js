export const resumeTemplates = [
  {
    id: 'editorial',
    name: 'Classic Editorial',
    category: 'Professional',
    tags: ['Two-column', 'Professional'],
    description: 'A refined editorial resume with balanced experience and education columns.',
    supportsPhoto: false,
    sections: ['experience', 'education', 'achievements', 'skills'],
    contentLimits: {
      entries: { experience: 2, education: 2, achievements: 3, skills: 8, projects: 0, certifications: 0, languages: 0, interests: 0 },
      characters: { summary: 0, description: 320, educationDescription: 180, projectDescription: 0, listItem: 44 },
    },
  },
  {
    id: 'bold',
    name: 'Bold Creative',
    category: 'Creative',
    tags: ['Photo-ready', 'Creative'],
    description: 'A confident black-and-gold design for visual portfolios and creative roles.',
    supportsPhoto: true,
    sections: ['summary', 'experience', 'education', 'skills', 'projects', 'interests'],
    contentLimits: {
      entries: { experience: 2, education: 1, achievements: 0, skills: 6, projects: 1, certifications: 0, languages: 0, interests: 3 },
      characters: { summary: 420, description: 280, educationDescription: 160, projectDescription: 240, listItem: 44 },
    },
  },
  {
    id: 'minimal',
    name: 'Minimal Professional',
    category: 'Minimalist',
    tags: ['ATS friendly', 'Minimal'],
    description: 'A clean single-column layout that keeps your experience easy to scan.',
    supportsPhoto: false,
    sections: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
    contentLimits: {
      entries: { experience: 2, education: 2, achievements: 0, skills: 8, projects: 1, certifications: 2, languages: 0, interests: 0 },
      characters: { summary: 480, description: 300, educationDescription: 180, projectDescription: 250, listItem: 48 },
    },
  },
  {
    id: 'wave',
    name: 'Creative Wave',
    category: 'Creative',
    tags: ['Photo-ready', 'Distinctive'],
    description: 'A striking wave header and spacious two-column layout for creative careers.',
    supportsPhoto: true,
    sections: ['summary', 'education', 'experience', 'skills', 'projects', 'languages', 'interests'],
    contentLimits: {
      entries: { experience: 2, education: 1, achievements: 0, skills: 6, projects: 1, certifications: 0, languages: 2, interests: 3 },
      characters: { summary: 360, description: 240, educationDescription: 140, projectDescription: 220, listItem: 42 },
    },
  },
]

const sampleResumes = {
  editorial: {
    personal: {
      name: 'Jeremy Namgung',
      title: 'Software Engineer',
      email: 'hello@reallygreatsite.com',
      phone: '123-456-7890',
      location: '123 Anywhere St., Any City, ST 12345',
      linkedin: 'www.reallygreatsite.com',
      website: '',
      photo: '',
    },
    summary: '',
    experience: [
      { id: 'editorial-exp-1', title: 'Software Engineer', company: 'The Systems Design Group', location: '', startDate: '2039', endDate: '2046', description: 'Assisted in development of a microservices-based system that reduced deployment time by 50%.\nImproved system performance through query optimization.' },
      { id: 'editorial-exp-2', title: 'Software Engineer', company: 'The Systems Design Inc.', location: '', startDate: '2036', endDate: '2039', description: 'Optimized an existing codebase, resulting in a 40% reduction in application load time.' },
    ],
    education: [
      { id: 'editorial-edu-1', degree: 'BS in Software Engineering', institution: 'State University', location: '', startDate: '2031', endDate: '2035', description: 'Graduated with Latin Honors, magna cum laude.' },
      { id: 'editorial-edu-2', degree: 'High School Diploma', institution: 'State High School', location: '', startDate: '2026', endDate: '2030', description: 'Class Salutatorian with GPA 3.9.' },
    ],
    skills: ['C#', 'C++', 'HTML', 'Java', 'JavaScript', 'Python'],
    projects: [],
    achievements: ['Outstanding Software Engineer of 2039 Awardee', 'Most Innovative Software Engineer Award Nominee'],
    certifications: [],
    languages: [],
    interests: [],
  },
  bold: {
    personal: {
      name: 'Samira Hadid',
      title: 'Software Developer',
      email: 'hello@reallygreatsite.com',
      phone: '123-456-7890',
      location: '123 Anywhere St., Any City',
      linkedin: '@reallygreatsite',
      website: '',
      photo: '',
    },
    summary: 'Passionate software developer with 3+ years of experience. Enjoys solving real-world problems through code and collaborating in agile teams.',
    experience: [
      { id: 'bold-exp-1', title: 'Full Stack Developer', company: 'Studio Shodwe', location: '', startDate: '2024', endDate: 'Present', description: 'Developed e-commerce features and optimized database queries.' },
      { id: 'bold-exp-2', title: 'Software Developer', company: 'Studio Liceria', location: '', startDate: '2022', endDate: '2024', description: 'Developed software and optimized database performance.' },
    ],
    education: [
      { id: 'bold-edu-1', degree: 'Bachelor of Computer Science', institution: 'Borcelle University', location: '', startDate: '2019', endDate: '2022', description: '' },
    ],
    skills: ['English', 'Coding', 'Unit Testing'],
    projects: [{ id: 'bold-project-1', name: 'E-commerce Platform', description: 'Built an accessible online storefront.', technologies: 'React, .NET', url: '' }],
    achievements: [],
    certifications: [],
    languages: [{ id: 'bold-lang-1', name: 'English', level: 'Native' }],
    interests: ['Open source', 'Cycling', 'Gaming'],
  },
  minimal: {
    personal: {
      name: 'Kyrie Petrakis',
      title: 'Software Developer',
      email: 'hello@reallygreatsite.com',
      phone: '123-456-7890',
      location: 'Any City',
      linkedin: '',
      website: 'www.reallygreatsite.com',
      photo: '',
    },
    summary: 'Software developer and systems architect with experience designing, building, and testing complex, scalable solutions. Focused on system efficiency, reliability, and clean architecture.',
    experience: [
      { id: 'minimal-exp-1', title: 'Senior Software Engineer', company: 'Rimberio', location: '', startDate: '2034', endDate: '2038', description: 'Led a team of engineers developing a new system architecture that improved performance and reduced infrastructure costs.' },
      { id: 'minimal-exp-2', title: 'Software Developer', company: 'Studio Shodwe', location: '', startDate: '2030', endDate: '2033', description: 'Improved application performance through database query optimization and automated testing.' },
    ],
    education: [
      { id: 'minimal-edu-1', degree: 'Master of Computer Science', institution: 'Rimberio University', location: '', startDate: '2030', endDate: '2032', description: 'Specialization in Applied Computer Science.' },
      { id: 'minimal-edu-2', degree: 'Bachelor of Computer Science', institution: 'Rimberio University', location: '', startDate: '2026', endDate: '2030', description: 'Specialization in Enterprise Systems.' },
    ],
    skills: ['Systems Analysis', 'User Research', 'Machine Learning', 'Agile Methodologies', 'Database Modeling'],
    projects: [],
    achievements: [],
    certifications: [],
    languages: [],
    interests: [],
  },
  wave: {
    personal: {
      name: 'Samira Hadid',
      title: 'Graphic Designer',
      email: 'hello@reallygreatsite.com',
      phone: '+123-456-7890',
      location: '123 Anywhere Street, Any City',
      linkedin: '',
      website: '',
      photo: '',
    },
    summary: 'Creative designer who turns complex ideas into clear, memorable visual experiences.',
    experience: [
      { id: 'wave-exp-1', title: 'Senior Graphic Designer', company: 'Artsy Studio', location: '', startDate: '2021', endDate: '2024', description: 'Led visual design for digital products and brand campaigns.' },
      { id: 'wave-exp-2', title: 'Product Designer', company: 'Laure Corp.', location: '', startDate: '2019', endDate: '2021', description: 'Created web and mobile experiences for growing businesses.' },
    ],
    education: [
      { id: 'wave-edu-1', degree: 'Bachelor of Design', institution: 'Wardiere University', location: '', startDate: '2009', endDate: '2013', description: '' },
    ],
    skills: ['Web Design', 'Branding', 'Graphic Design', 'SEO', 'Marketing'],
    projects: [],
    achievements: [],
    certifications: [],
    languages: [{ id: 'wave-lang-1', name: 'English', level: 'Fluent' }, { id: 'wave-lang-2', name: 'French', level: 'Intermediate' }],
    interests: ['Illustration', 'Photography'],
  },
}

export function createTemplatePreviewData(templateId) {
  const resume = JSON.parse(JSON.stringify(sampleResumes[templateId] || sampleResumes.minimal))
  const sections = getTemplate(templateId).sections
  resume.enabledSections = [...sections]
  resume.sectionOrder = [...sections]
  return resume
}

export function createEmptyResumeData(templateId) {
  const template = getTemplate(templateId)
  const sections = template.sections
  const sample = sampleResumes[template.id] || sampleResumes.minimal
  const blankList = (section) => {
    const examples = sample[section] || []
    const count = Math.min(1, getTemplate(template.id).contentLimits.entries[section] || 0)
    return Array.from({ length: count }, (_, index) => {
      const example = examples[index]
      if (typeof example === 'string' || !example) return ''
      return Object.fromEntries(
        Object.keys(example)
          .filter((key) => key !== 'id')
          .map((key) => [key, ''])
          .concat([['id', `${template.id}-${section}-draft-${index + 1}`]]),
      )
    })
  }

  return {
    personal: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      photo: '',
    },
    summary: '',
    experience: sections.includes('experience') ? blankList('experience') : [],
    education: sections.includes('education') ? blankList('education') : [],
    skills: sections.includes('skills') ? blankList('skills') : [],
    projects: sections.includes('projects') ? blankList('projects') : [],
    achievements: sections.includes('achievements') ? blankList('achievements') : [],
    certifications: sections.includes('certifications') ? blankList('certifications') : [],
    languages: sections.includes('languages') ? blankList('languages') : [],
    interests: sections.includes('interests') ? blankList('interests') : [],
    enabledSections: [...sections],
    sectionOrder: [...sections],
  }
}

export function adaptResumeToTemplate(resume, templateId) {
  const template = getTemplate(templateId)
  const empty = createEmptyResumeData(templateId)
  const sectionOrder = Array.isArray(resume.sectionOrder) ? resume.sectionOrder : []
  const customSectionIds = Array.isArray(resume.customSections)
    ? resume.customSections.map((section) => section.id)
    : []
  const knownSections = Object.keys(empty).filter((key) => Array.isArray(empty[key]))
  const preservedOrder = sectionOrder.filter((section) => knownSections.includes(section) || customSectionIds.includes(section))
  const preservedEnabled = Array.isArray(resume.enabledSections)
    ? resume.enabledSections.filter((section) => knownSections.includes(section) || customSectionIds.includes(section))
    : []
  const data = {
    ...empty,
    ...resume,
    personal: { ...empty.personal, ...resume.personal },
    enabledSections: [...new Set([...template.sections, ...preservedEnabled, ...customSectionIds])],
    sectionOrder: [...new Set([...preservedOrder, ...template.sections])],
  }
  for (const key of Object.keys(empty)) {
    if (Array.isArray(empty[key]) && !Array.isArray(resume[key])) data[key] = empty[key]
  }
  return data
}

export function getTemplate(templateId) {
  return resumeTemplates.find((template) => template.id === templateId) || resumeTemplates[0]
}

export function getEntryLimit(templateId, section) {
  return getTemplate(templateId).contentLimits.entries[section] ?? 0
}
