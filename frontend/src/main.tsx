import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import FavoritesProvider from './context/FavoritesProvider'
import AdoptionProvider from './context/AdoptionProvider'
import { PetProvider } from './context/PetContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FavoritesProvider>
      <AdoptionProvider>
        <PetProvider>
          <App />
        </PetProvider>
      </AdoptionProvider>
    </FavoritesProvider>
  </StrictMode>,
)
