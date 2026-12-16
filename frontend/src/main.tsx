import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ToastProvider } from './context/ToastContext'
import { AuthProvider } from './context/AuthContext'
import FavoritesProvider from './context/FavoritesProvider'
import AdoptionProvider from './context/AdoptionProvider'
import { PetProvider } from './context/PetContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <FavoritesProvider>
          <AdoptionProvider>
            <PetProvider>
              <App />
            </PetProvider>
          </AdoptionProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ToastProvider>
  </StrictMode>,
)
