import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { PetProvider } from './context/PetContext'

const App = () => {
  return (
    <BrowserRouter>
        <PetProvider>
          <AppRoutes />
      </PetProvider>
    </BrowserRouter>
  )
}

export default App