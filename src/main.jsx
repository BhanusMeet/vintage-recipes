import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Storefront from './pages/Storefront'
import Admin from './pages/Admin'
import { InkFilter } from './components/Ornaments'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InkFilter />
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
        <Route path="*" element={<Storefront />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
