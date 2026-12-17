import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import '@fontsource/geist/400.css'
import '@fontsource/geist/500.css'
import '@fontsource/geist/600.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import './styles/tokens.css'
import './index.css'
import { router } from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BookingsProvider } from './context/BookingsContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BookingsProvider>
        <RouterProvider router={router} />
      </BookingsProvider>
    </AuthProvider>
  </StrictMode>,
)
