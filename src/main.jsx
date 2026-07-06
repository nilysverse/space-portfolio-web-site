import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import './i18n'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div style={{color: 'white', padding: '2rem'}}>Loading Systems...</div>}>
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
