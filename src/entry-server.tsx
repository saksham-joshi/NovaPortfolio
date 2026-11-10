import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { getHeadFields, PAGE_HEADS } from './lib/pageHead'

export const PRERENDER_PATHS = Object.keys(PAGE_HEADS)

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function replaceRequired(html: string, pattern: RegExp, replacement: (match: string) => string) {
  if (!pattern.test(html)) {
    throw new Error(`index.html has no match for ${pattern.source}`)
  }
  return html.replace(pattern, replacement)
}

export function renderPage(template: string, path: string) {
  const head = PAGE_HEADS[path]
  if (!head) {
    throw new Error(`No head tags defined for ${path}`)
  }

  const body = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  )

  let html = replaceRequired(
    template,
    /<title>[\s\S]*?<\/title>/,
    () => `<title>${escapeHtml(head.title)}</title>`
  )

  for (const { tag, key, name, attribute, value } of getHeadFields(head)) {
    html = replaceRequired(
      html,
      new RegExp(`<${tag}\\b[^>]*\\b${key}="${name}"[^>]*>`),
      (element) =>
        element.replace(
          new RegExp(`\\b${attribute}="[^"]*"`),
          () => `${attribute}="${escapeHtml(value)}"`
        )
    )
  }

  return replaceRequired(
    html,
    /<div id="root"><\/div>/,
    () => `<div id="root" data-prerendered-path="${path}">${body}</div>`
  )
}
