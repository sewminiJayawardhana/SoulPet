import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext'
import FavoritesProvider from './context/FavoritesProvider'
import AdoptionProvider from './context/AdoptionProvider'
import { PetProvider } from './context/PetContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <FavoritesProvider>
        <AdoptionProvider>
          <PetProvider>
            <App />
          </PetProvider>
        </AdoptionProvider>
      </FavoritesProvider>
    </AuthProvider>
  </StrictMode>,
)
