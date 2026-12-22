import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './motion.css'
import './styles/site.css'
import './styles/pages.css'
import './styles/kobu-tokens.css'
import './styles/kobu-shell.css'
import './styles/kobu-home.css'
import './styles/kobu-ticker.css'
import './styles/kobu-panel.css'
import './styles/kobu-links.css'
import App from './App'

window.__lbaAlive = true
window.__tsAlive = true

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
