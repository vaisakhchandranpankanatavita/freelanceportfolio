import type { ReactNode } from 'react'

const P: Record<string, ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  download: <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  cap: <path d="M2 9l10-5 10 5-10 5-10-5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" />,
  scholar: <path d="M2 9l10-5 10 5-10 5-10-5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" />,
  orcid: <><circle cx="12" cy="12" r="9" /><path d="M9 8v8M12 8h2.2a4 4 0 0 1 0 8H12z" /></>,
  wos: <path d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 8v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0V16" /></>,
  blog: <path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19l-4 1zM14 7l3 3" />,
  scopusp: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></>,
  scopus: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></>,
  access: <><circle cx="12" cy="5" r="1.8" /><path d="M5 9h14M12 9v5l-3 6M12 14l3 6" /></>,
  frame: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18M8 5v4M13 5v4" /></>,
  dna: <path d="M7 3c0 5.5 10 5.5 10 9s-10 3.5-10 9M17 3c0 5.5-10 5.5-10 9s10 3.5 10 9M9 7h6M9 17h6" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
  book: <path d="M12 6.5C10.5 5 8 4.5 4 4.5v13c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-13c-4 0-6.5.5-8 2zM12 6.5v13" />,
  langs: <path d="M4 5h9M8.5 3v2M6 5c.5 4 3 7 6.5 8M12 5c-.5 4-3 7-7.5 8.5M14 20l4-9 4 9M15.5 17h5" />,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.5M18 14.5c2 .8 3.5 2.8 3.5 5.5" /></>,
  award: <><circle cx="12" cy="9" r="5" /><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  play: <><circle cx="12" cy="12" r="9" /><path d="M10.2 8.6v6.8l5.6-3.4z" /></>,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
}

export const INTEREST_ICON: Record<string, string> = {
  'Disability studies': 'access', 'Autism representation': 'frame', 'Eugenics': 'dna', 'Trauma studies': 'shield',
  'Literary studies': 'book', 'English language teaching': 'langs', 'Inclusive education': 'users',
}
export const ROLE_ICON: Record<string, string> = { presented: 'mic', attended: 'eye', resource: 'users' }
export const PROFILE_ICON: Record<string, string> = {
  Scopus: 'scopus',
  'Google Scholar': 'scholar', ORCID: 'orcid', 'Web of Science': 'wos', LinkedIn: 'linkedin', Blog: 'blog',
}

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>
  )
}
