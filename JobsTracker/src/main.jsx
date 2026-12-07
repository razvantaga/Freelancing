import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Entry point - mounts the React app into #root and loads the global styles (index.css).
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// ====== TO DO ======

// FAZA 1 — CRUD --- BIFAT
// ├── Add application -- bifat
// ├── Edit application -- bifat
// ├── Delete application -- bifat
// └── View details -- bifat

// FAZA 2 — UX --- BIFAT
// ├── Search -- bifat
// ├── Filters -- bifat
// ├── Sorting -- bifat 
// ├── Toasts -- bifat
// └── Confirmation dialogs  -- bifat

// FAZA 3 — DATA -- BIFAT
// ├── localStorage -- bifat
// ├── Activity history -- bifat
// ├── Notes -- bifat
// ├── Tags -- bifat
// └── Priority -- bifat

// FAZA 4 — Productivity -- BIFAT
// ├── Reminders -- bifat
// ├── Interview dates -- bifat
// ├── Calendar -- bifat
// └── Follow - ups -- bifat

// FAZA 5 — Analytics -- BIFAT
// ├── Dashboard -- bifat 
// ├── Conversion rates -- bifat  
// ├── Charts -- bifat
// └── Statistics -- bifat

// FAZA 6 — Advanced -- BIFAT
// ├── Reordering -- bifat
// ├── Undo -- bifat
// ├── Keyboard shortcuts -- bifat
// ├── Command palette -- bifat
// ├── Light / Dark Themes -- bifat
// └── Optimistic UI -- bifat

// FAZA 7 — Production
// ├── Authentication
// ├── Backend API
// ├── Database
// ├── Import / Export
// └── Deployment
