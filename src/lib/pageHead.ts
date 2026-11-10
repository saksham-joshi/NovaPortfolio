const SITE_URL = 'https://www.sakshamjoshi.com'

interface PageHead {
  title: string
  description: string
  path: string
}

interface HeadField {
  tag: 'meta' | 'link'
  key: 'name' | 'property' | 'rel'
  name: string
  attribute: 'content' | 'href'
  value: string
}

const HOME_HEAD: PageHead = {
  title: 'Saksham Joshi: Software Engineer and Creator of SRON',
  description:
    'Saksham Joshi — Creator of the SRON programming language. Expert in C++, systems programming, interpreters, compilers, and DBMS internals.',
  path: '/'
}

export const PAGE_HEADS: Partial<Record<string, PageHead>> = {
  '/': HOME_HEAD,
  // Alias of the homepage, so it canonicalizes there
  '/home': HOME_HEAD,
  '/experience': {
    title: 'Experience: Saksham Joshi, Software Engineer',
    description:
      'Startup, internship and open source experience of Saksham Joshi, a software engineer and the creator of the SRON programming language.',
    path: '/experience'
  },
  '/projects': {
    title: 'Projects by Saksham Joshi: SRON, FreeQR, Senti-Vox',
    description:
      'Projects by Saksham Joshi, including the SRON programming language, Senti-Vox, FreeQR, the SJ Azure VS Code theme and NovaPortfolio.',
    path: '/projects'
  },
  '/education': {
    title: 'Education and Certifications: Saksham Joshi',
    description:
      'Education of Saksham Joshi: degrees from Graphic Era University and Graphic Era Hill University, C++ competition wins, certifications and seminars.',
    path: '/education'
  },
  '/contact': {
    title: 'Contact Saksham Joshi',
    description:
      'Contact Saksham Joshi by email, connect on GitHub, LinkedIn, Hugging Face, YouTube, X and Instagram, or subscribe to the newsletter.',
    path: '/contact'
  },
  '/resume': {
    title: 'Resume: Saksham Joshi, Software Engineer',
    description:
      'View or download the 2026 resumes of Saksham Joshi, one for software engineering roles and one for full stack engineering roles.',
    path: '/resume'
  }
}

export function getHeadFields({ title, description, path }: PageHead): HeadField[] {
  const url = `${SITE_URL}${path}`

  return [
    { tag: 'link', key: 'rel', name: 'canonical', attribute: 'href', value: url },
    { tag: 'meta', key: 'name', name: 'description', attribute: 'content', value: description },
    { tag: 'meta', key: 'property', name: 'og:title', attribute: 'content', value: title },
    { tag: 'meta', key: 'property', name: 'og:url', attribute: 'content', value: url },
    { tag: 'meta', key: 'name', name: 'twitter:title', attribute: 'content', value: title },
    {
      tag: 'meta',
      key: 'name',
      name: 'twitter:description',
      attribute: 'content',
      value: description
    }
  ]
}

// Keeps the head in step with client-side navigation
export function applyPageHead(path: string) {
  const head = PAGE_HEADS[path]
  if (!head) return

  document.title = head.title
  for (const { tag, key, name, attribute, value } of getHeadFields(head)) {
    document.head.querySelector(`${tag}[${key}="${name}"]`)?.setAttribute(attribute, value)
  }
}
