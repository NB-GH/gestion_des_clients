import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Entrée de l'application : pointe vers App.jsx */}
    <App />
  </StrictMode>,
)
