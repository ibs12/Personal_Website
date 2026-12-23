// Single source of truth for identity, links and metadata copy.
export const SITE = {
  name: 'Ibrahim Allahbukhsh',
  url: 'https://ibrahimallahbukhsh.com',
  title: 'Ibrahim Allahbukhsh | AI Delivery & Automation',
  description:
    'Technical project delivery and AI automation at Citi Treasury. Builds agentic AI systems with LangGraph, Claude and RAG.',
  jobTitle: 'Trade Support Specialist, Technical Project Delivery & AI Automation',
  employer: 'Citi',
  location: 'New York, NY',
  email: 'ibrahimallahb@gmail.com',
  github: 'https://github.com/ibs12',
  linkedin: 'https://www.linkedin.com/in/iallahbu/',
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
