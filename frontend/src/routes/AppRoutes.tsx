import { Routes, Route } from 'react-router-dom'

import HomePage from '../pages/HomePage'
import BrowsePetsPage from '../pages/BrowsePetsPage'
import FindMyPetPage from '../pages/FindMyPetPage'
import MatchingResultsPage from '../pages/MatchingResultsPage'
import HowItWorksPage from '../pages/HowItWorksPage'
import AboutPage from '../pages/AboutPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import FavoritesPage from '../pages/FavoritesPage'
import MyApplicationsPage from '../pages/MyApplicationsPage'
import ProfilePage from '../pages/ProfilePage'
import MainLayout from '../layouts/MainLayout'
import PetDetailsPage from '../pages/PetDetailsPage'
import AdoptionApplicationPage from '../pages/AdoptionApplicationPage'
import ShelterDashboardPage from '../pages/ShelterDashboardPage'
import AddPetPage from '../pages/AddPetPage'
import ProtectedRoute from '../components/auth/ProtectedRoute'

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/pets" element={<BrowsePetsPage />} />
        <Route path="/pets/:id" element={<PetDetailsPage />} />
        <Route path="/find-my-pet" element={<FindMyPetPage />} />
        <Route path="/matching-results" element={<MatchingResultsPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Authenticated User Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/my-applications" element={<MyApplicationsPage />} />
          <Route path="/adopt/:id" element={<AdoptionApplicationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Shelter & Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['shelter', 'admin']} />}>
          <Route path="/shelter/dashboard" element={<ShelterDashboardPage />} />
          <Route path="/shelter/pets/add" element={<AddPetPage />} />
        </Route>

        {/* Admin-Only Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard" element={<ShelterDashboardPage />} />
        </Route>
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<h1>Page Not Found</h1>} />
    </Routes>
  )
}

export default AppRoutes
