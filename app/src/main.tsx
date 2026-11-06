import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initAnalytics } from './lib/analytics'
import { initObservability } from './lib/observability'

initObservability()
// Analytics must never break the page: a failed init only costs data.
void initAnalytics().catch((error) => console.warn('[analytics]', error))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
