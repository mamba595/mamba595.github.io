import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/ibm-plex-sans'
import { App } from './App'
import type { PageId } from './data/profile'
import './styles.css'

const page = (document.body.dataset.page ?? 'home') as PageId

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App page={page} />
  </StrictMode>,
)
