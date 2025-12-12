import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import Wooho from './pages/Wooho'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Wooho  />}>
        </Route>

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

