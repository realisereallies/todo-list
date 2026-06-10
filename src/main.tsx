import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import StarField from './StarField.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StarField />
    <App />
  </StrictMode>,
)
