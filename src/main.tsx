import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { getBrowserPath } from './lib/hydration'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Unknown URLs fall back to the homepage HTML, so only hydrate an exact match
if (container.dataset.prerenderedPath === getBrowserPath()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
