import HeroSection from '../components/home/HeroSection'
import PetCategories from '../components/home/PetCategories'
import HowItWorksSection from '../components/home/HowItWorksSection'
import FeaturedPets from '../components/home/FeaturedPets'

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <PetCategories />
      <FeaturedPets />
      <HowItWorksSection />
    </>
  )
}

export default HomePage