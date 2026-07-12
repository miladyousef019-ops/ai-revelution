import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AiBenifits from '../components/AiBenifits'
import AiTypes from '../components/AiTypes'
import Contact from '../components/Contact'
import Footer from '../components/Footer'













const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AiTypes />
        <AiBenifits />
        <Contact />
        <Footer />

      </main>
    </>
  )
}

export default Home




















