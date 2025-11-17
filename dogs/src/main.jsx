import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BreedPage from './pages/BreedPage/BreedPage.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
