import React from 'react'
import HeroSection from '../Component/HeroSection'
import ServicesSection from '../Component/ServiceSection'
import AboutSection from '../Component/AboutSection'
import TechStackSection from '../Component/TechStackSection'
import DevelopmentSection from '../Component/DevelopmentSection'
import ContactSection from '../Component/ContactSection'

const Home = () => {
  return (
    <div>
        <HeroSection/>
        <ServicesSection/>
        <AboutSection/>
        <TechStackSection/>
        <DevelopmentSection/>
        <ContactSection/>
        
    </div>
  )
}

export default Home